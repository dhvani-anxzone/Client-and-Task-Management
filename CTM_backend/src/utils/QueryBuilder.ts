import {
    Op,
    WhereOptions,
    Order,
    Includeable,
} from "sequelize";

import {
    FilterCondition,
    FilterOperator,
    SortConfig,
} from "../core/types/QueryTypes";

export class QueryBuilder {

    private static readonly OPERATOR_MAP: Record<
        FilterOperator,
        symbol
    > = {
        [FilterOperator.EQ]: Op.eq,
        [FilterOperator.NE]: Op.ne,
        [FilterOperator.GT]: Op.gt,
        [FilterOperator.GTE]: Op.gte,
        [FilterOperator.LT]: Op.lt,
        [FilterOperator.LTE]: Op.lte,
        [FilterOperator.LIKE]: Op.like,
        [FilterOperator.ILIKE]: Op.iLike,
        [FilterOperator.IN]: Op.in,
        [FilterOperator.NOT_IN]: Op.notIn,
        [FilterOperator.BETWEEN]: Op.between,
        [FilterOperator.IS_NULL]: Op.is,
        [FilterOperator.IS_NOT_NULL]: Op.not,
    };

    // WHERE

    static buildWhereClause(
        filters: FilterCondition[] = []
    ): WhereOptions {

        const where: any = {};

        for (const filter of filters) {

            const {
                field,
                operator,
                value,
            } = filter;

            const sequelizeOperator =
                this.OPERATOR_MAP[operator];

            // Nested field support
            const finalField =
                field.includes(".")
                    ? `$${field}$`
                    : field;

            // NULL
            if (
                operator === FilterOperator.IS_NULL
            ) {
                where[finalField] = {
                    [sequelizeOperator]: null,
                };

                continue;
            }

            // NOT NULL
            if (
                operator ===
                FilterOperator.IS_NOT_NULL
            ) {
                where[finalField] = {
                    [sequelizeOperator]: null,
                };

                continue;
            }

            // Normal operators
            where[finalField] = {
                [sequelizeOperator]: value,
            };
        }

        return where;
    }

    // SEARCH


    static buildSearchClause(
        term?: string,
        fields: string[] = []
    ): WhereOptions {

        if (!term || fields.length === 0) {
            return {};
        }

        return {
            [Op.or]: fields.map((field) => {

                const finalField =
                    field.includes(".")
                        ? `$${field}$`
                        : field;

                return {
                    [finalField]: {
                        [Op.iLike]: `%${term}%`,
                    },
                };
            }),
        };
    }

    // ORDER

    static buildOrderClause(
        sortConfigs: SortConfig[] = []
    ): Order {

        return sortConfigs.map((sort) => {

            const {
                field,
                direction,
            } = sort;

            // Nested sorting
            if (field.includes(".")) {

                const parts =
                    field.split(".");

                const column =
                    parts.pop()!;

                const associations =
                    parts.map((part) => ({
                        association: part,
                    }));

                return [
                    ...associations,
                    column,
                    direction.toUpperCase(),
                ] as any;
            }

            // Top-level sorting
            return [
                field,
                direction.toUpperCase(),
            ];
        });
    }
    // INCLUDE

    static buildIncludeClause(
        includes: string[] = []
    ): Includeable[] {

        return includes.map((include) => {

            const parts =
                include.split(".");

            // Single relation
            if (parts.length === 1) {
                return {
                    association: include,
                    required: false,
                    duplicating: false,
                };
            }

            // Nested relation
            let current: any = {
                association: parts[0],
                required: false,
                duplicating: false,
            };

            const root = current;

            for (let i = 1; i < parts.length; i++) {

                current.include = [
                    {
                        association: parts[i],
                        required: false,
                        duplicating: false,
                    },
                ];

                current = current.include[0];
            }

            return root;
        });
    }

    // AUTO INCLUDE EXTRACTION

    static extractIncludePathsFromFilters(
        filters: FilterCondition[] = [],
        searchFields: string[] = [],
        sortFields: string[] = []
    ): string[] {

        const paths = new Set<string>();

        const processField = (field: string) => {

            if (!field.includes(".")) {
                return;
            }

            const parts = field.split(".");

            parts.pop(); // remove column

            for (
                let i = 1;
                i <= parts.length;
                i++
            ) {
                paths.add(
                    parts.slice(0, i).join(".")
                );
            }
        };

        // Filters
        filters.forEach((filter) =>
            processField(filter.field)
        );

        // Search
        searchFields.forEach(processField);

        // Sort
        sortFields.forEach(processField);

        return Array.from(paths);
    }
}