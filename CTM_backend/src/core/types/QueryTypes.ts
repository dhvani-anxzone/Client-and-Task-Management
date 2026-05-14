/**
 * Filter operators supported by the query system
 */
export enum FilterOperator {
    EQ = 'eq',           // Equal
    NE = 'ne',           // Not equal
    GT = 'gt',           // Greater than
    GTE = 'gte',         // Greater than or equal
    LT = 'lt',           // Less than
    LTE = 'lte',         // Less than or equal
    LIKE = 'like',       // SQL LIKE (case-sensitive)
    ILIKE = 'ilike',     // SQL ILIKE (case-insensitive)
    IN = 'in',           // In array
    NOT_IN = 'notIn',    // Not in array
    BETWEEN = 'between', // Between two values
    IS_NULL = 'isNull',  // Is NULL
    IS_NOT_NULL = 'isNotNull', // Is NOT NULL
}

/**
 * Sort direction
 */
export enum SortDirection {
    ASC = 'asc',
    DESC = 'desc',
}

/**
 * Individual filter condition
 * Supports nested field paths like "user.profile.name"
 */
export interface FilterCondition {
    field: string;              // Column or nested path (e.g., "status" or "user.profile.name")
    operator: FilterOperator;
    value?: any;                // Value to compare (not needed for isNull/isNotNull)
}

/**
 * Search configuration
 */
export interface SearchConfig {
    term: string;               // Search term
    fields: string[];           // Fields to search in (supports nested paths)
}

/**
 * Sort configuration
 */
export interface SortConfig {
    field: string;              // Column or nested path (e.g., "createdAt" or "user.name")
    direction: SortDirection;
}

/**
 * Pagination configuration (page-based)
 */
export interface PaginationConfig {
    page: number;               // Page number (1-indexed)
    limit: number;              // Items per page (max 100)
}

/**
 * Main query options interface
 */
export interface QueryOptions<T = any> {
    filters?: FilterCondition[];    // AND conditions
    search?: SearchConfig;          // OR conditions across specified fields
    sort?: SortConfig[];            // Multiple sort criteria
    pagination?: PaginationConfig;  // Pagination settings
    include?: string[];             // Relations to include (e.g., ["user", "user.profile"])
    schema?: string;                // Target tenant schema for the query
}

/**
 * Paginated result wrapper
 */
export interface PaginatedResult<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;              // Total items
        totalPages: number;         // Total pages
        hasNext: boolean;
        hasPrev: boolean;
    };
}

/**
 * Query validation configuration
 */
export interface QueryValidationConfig {
    maxNestedDepth?: number;        // Default: 5
    maxFilters?: number;            // Default: 20
    maxSortFields?: number;         // Default: 5
    maxPageLimit?: number;          // Default: 100
    allowedOperators?: FilterOperator[];
}
