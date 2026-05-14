import {
    Model,
    ModelStatic,
    FindAndCountOptions,
    WhereOptions,
    Op,
    Order,
    FindOptions,
    CreationAttributes,
    UpdateOptions,
    DestroyOptions,
    CreateOptions,
    BulkCreateOptions,
} from "sequelize";

import {
    QueryOptions,
    PaginatedResult,
} from "../types/QueryTypes";

import { QueryBuilder } from './../../utils/QueryBuilder';

export class BaseRepository<T extends Model> {

    constructor(
        protected model: ModelStatic<T>
    ) {}

    //basic crud queries
     async create(
        data: CreationAttributes<T>,
        options?: CreateOptions
    ): Promise<T> {
        return this.model.create(
            data as any,
            options
        );
    }

    async bulkCreate(
        data: CreationAttributes<T>[],
        options?: BulkCreateOptions
    ): Promise<T[]> {
        return this.model.bulkCreate(
            data as any[],
            options
        );
    }

    async findById(
        id: string,
        options?: FindOptions
    ): Promise<T | null> {
        return this.model.findByPk(
            id,
            options
        );
    }

    async findOne(
        where: WhereOptions,
        options?: FindOptions
    ): Promise<T | null> {
        return this.model.findOne({
            where,
            ...options,
        });
    }

    async findAll(
        where: WhereOptions = {},
        options?: FindOptions
    ): Promise<T[]> {
        return this.model.findAll({
            where,
            ...options,
        });
    }

    async update(
        where: WhereOptions,
        data: Record<string, any>,
        options?: Omit<UpdateOptions, "where">
    ): Promise<[affectedCount: number]> {
        return this.model.update(
            data as any,
            {
                where,
                ...options,
            }
        );
    }

    async delete(
        where: WhereOptions,
        options?: DestroyOptions
    ): Promise<number> {
        return this.model.destroy({
            where,
            ...options,
        });
    }

    async count(
        where: WhereOptions = {}
    ): Promise<number> {
        return this.model.count({
            where,
        });
    }

    async findWithQuery(
        queryOptions: QueryOptions
    ): Promise<PaginatedResult<T>> {
 // 1. Extract query options with defaults

        const {
            filters = [],
            search,
            sort = [],
            pagination = {
                page: 1,
                limit: 10,
            },
            include = [],
        } = queryOptions;

        // FILTERS
      
        // 2. Build base filter conditions
        let where: WhereOptions =
            QueryBuilder.buildWhereClause(
                filters
            );

        // SEARCH
        // 3. Add search conditions
        if (search?.term) {

            const searchWhere =
                QueryBuilder.buildSearchClause(
                    search.term,
                    search.fields
                );
            // 4. Merge filters + search conditions using AND
            if (
                Object.keys(searchWhere).length > 0
            ) {

                where =
                    Object.keys(where).length > 0
                        ? {
                              [Op.and]: [
                                  where,
                                  searchWhere,
                              ],
                          }
                        : searchWhere;
            }
        }

        // AUTO INCLUDE EXTRACTION
        // 5. Extract auto includes from filters/search/sort fields
        const autoIncludes =
            QueryBuilder.extractIncludePathsFromFilters(
                filters,
                search?.fields || [],
                sort.map((s) => s.field)
            );

       
        // MERGE INCLUDES
     
        // 6. Merge manual includes with auto includes
        const mergedIncludes = [
            ...new Set([
                ...include,
                ...autoIncludes,
            ]),
        ];

        // INCLUDE
       
        // 7. Build Sequelize include clause
        const includeClause =
            QueryBuilder.buildIncludeClause(
                mergedIncludes
            );

        // SORTING
             // 8. Build sorting/order clause
        const order: Order =
            QueryBuilder.buildOrderClause(
                sort
            );

        
        // PAGINATION
       
            // 9. Calculate pagination values
        const page =
            Number(pagination.page) || 1;

        const limit =
            Number(pagination.limit) || 10;

        const offset =
            (page - 1) * limit;

       
        // FINAL QUERY
        
             // 10. Build final Sequelize query object
        const options: FindAndCountOptions = {
            where,

            include: includeClause,

            order,

            limit,
            offset,

            distinct: true,

            subQuery: false,
        };
        // 11. Execute query with count
        const {
            rows,
            count,
        } = await this.model.findAndCountAll(
            options
        );

       // 12. Calculate total pages
        const totalPages =
            Math.ceil(count / limit);
        // 13. Return paginated response
        return {
            data: rows,

            pagination: {
                total: count,

                page,
                limit,

                totalPages,

                hasNext:
                    page < totalPages,

                hasPrev:
                    page > 1,
            },
        };
    }
}