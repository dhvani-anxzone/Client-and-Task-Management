/**
 * Global Error Codes
 * Standard codes for all API errors with metadata
 */

export enum ErrorCode {
    // Validation Errors (400)
    VALIDATION_ERROR = 'VALIDATION_ERROR',
    INVALID_INPUT = 'INVALID_INPUT',
    MISSING_FIELD = 'MISSING_FIELD',

    // Authentication Errors (401)
    AUTHENTICATION_REQUIRED = 'AUTHENTICATION_REQUIRED',
    TOKEN_EXPIRED = 'TOKEN_EXPIRED',
    INVALID_TOKEN = 'INVALID_TOKEN',
    INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',

    // Permission Errors (403)
    PERMISSION_DENIED = 'PERMISSION_DENIED',
    WORKSPACE_ACCESS_DENIED = 'WORKSPACE_ACCESS_DENIED',

    // Resource Errors (404)
    RESOURCE_NOT_FOUND = 'RESOURCE_NOT_FOUND',
    USER_NOT_FOUND = 'USER_NOT_FOUND',
    WORKSPACE_NOT_FOUND = 'WORKSPACE_NOT_FOUND',

    // Conflict Errors (409)
    RESOURCE_CONFLICT = 'RESOURCE_CONFLICT',
    DUPLICATE_ENTRY = 'DUPLICATE_ENTRY',

    // Server Errors (500)
    INTERNAL_ERROR = 'INTERNAL_ERROR',
    DATABASE_ERROR = 'DATABASE_ERROR',
    EXTERNAL_SERVICE_ERROR = 'EXTERNAL_SERVICE_ERROR',
}

export interface ErrorDetails {
    [key: string]: any;
}

export interface ErrorMetadata {
    httpStatus: number;
    defaultMessage: string;
    defaultUserMessage: string;
}

/**
 * Error metadata mapping - provides default values for each error code
 */
export const ERROR_METADATA: Record<ErrorCode, ErrorMetadata> = {
    // Validation
    [ErrorCode.VALIDATION_ERROR]: {
        httpStatus: 400,
        defaultMessage: 'Validation Error',
        defaultUserMessage: 'Please check your input and try again.',
    },
    [ErrorCode.INVALID_INPUT]: {
        httpStatus: 400,
        defaultMessage: 'Invalid Input',
        defaultUserMessage: 'The provided input is invalid.',
    },
    [ErrorCode.MISSING_FIELD]: {
        httpStatus: 400,
        defaultMessage: 'Missing Required Field',
        defaultUserMessage: 'Please fill in all required fields.',
    },

    // Authentication
    [ErrorCode.AUTHENTICATION_REQUIRED]: {
        httpStatus: 401,
        defaultMessage: 'Authentication Required',
        defaultUserMessage: 'Please log in to continue.',
    },
    [ErrorCode.TOKEN_EXPIRED]: {
        httpStatus: 401,
        defaultMessage: 'Session Expired',
        defaultUserMessage: 'Your session has expired. Please log in again.',
    },
    [ErrorCode.INVALID_TOKEN]: {
        httpStatus: 401,
        defaultMessage: 'Invalid Token',
        defaultUserMessage: 'Your authentication is invalid. Please log in again.',
    },
    [ErrorCode.INVALID_CREDENTIALS]: {
        httpStatus: 401,
        defaultMessage: 'Invalid Credentials',
        defaultUserMessage: 'The email or password you entered is incorrect.',
    },

    // Permission
    [ErrorCode.PERMISSION_DENIED]: {
        httpStatus: 403,
        defaultMessage: 'Access Denied',
        defaultUserMessage: 'You do not have permission to perform this action. Contact your administrator.',
    },
    [ErrorCode.WORKSPACE_ACCESS_DENIED]: {
        httpStatus: 403,
        defaultMessage: 'Workspace Access Denied',
        defaultUserMessage: 'You do not have access to this workspace.',
    },

    // Resource
    [ErrorCode.RESOURCE_NOT_FOUND]: {
        httpStatus: 404,
        defaultMessage: 'Not Found',
        defaultUserMessage: 'The requested resource could not be found.',
    },
    [ErrorCode.USER_NOT_FOUND]: {
        httpStatus: 404,
        defaultMessage: 'User Not Found',
        defaultUserMessage: 'The specified user does not exist.',
    },
    [ErrorCode.WORKSPACE_NOT_FOUND]: {
        httpStatus: 404,
        defaultMessage: 'Workspace Not Found',
        defaultUserMessage: 'The specified workspace does not exist.',
    },

    // Conflict
    [ErrorCode.RESOURCE_CONFLICT]: {
        httpStatus: 409,
        defaultMessage: 'Conflict',
        defaultUserMessage: 'This action conflicts with existing data.',
    },
    [ErrorCode.DUPLICATE_ENTRY]: {
        httpStatus: 409,
        defaultMessage: 'Duplicate Entry',
        defaultUserMessage: 'This record already exists.',
    },

    // Server
    [ErrorCode.INTERNAL_ERROR]: {
        httpStatus: 500,
        defaultMessage: 'Internal Server Error',
        defaultUserMessage: 'Something went wrong. Please try again later.',
    },
    [ErrorCode.DATABASE_ERROR]: {
        httpStatus: 500,
        defaultMessage: 'Database Error',
        defaultUserMessage: 'A database error occurred. Please try again later.',
    },
    [ErrorCode.EXTERNAL_SERVICE_ERROR]: {
        httpStatus: 500,
        defaultMessage: 'External Service Error',
        defaultUserMessage: 'An external service is unavailable. Please try again later.',
    },
};
