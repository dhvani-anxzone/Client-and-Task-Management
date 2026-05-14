import { ErrorCode, ERROR_METADATA, ErrorDetails } from './ErrorCodes';

export interface StructuredError {
    code: ErrorCode;
    details?: ErrorDetails | undefined;
    userMessage: string;
    hint?: string | undefined;
}

export class AppError extends Error {
    public readonly statusCode: number;
    public readonly isOperational: boolean;
    public readonly code: ErrorCode;
    public readonly details?: ErrorDetails | undefined;
    public readonly userMessage: string;
    public readonly hint?: string | undefined;

    /**
     * Creates a structured application error
     * Supports two constructor signatures for backward compatibility:
     * 
     * NEW: AppError(ErrorCode, { message?, userMessage?, details?, hint?, statusCode? })
     * LEGACY: AppError(message: string, statusCode?: number, errors?: any)
     */
    constructor(
        codeOrMessage: ErrorCode | string,
        optionsOrStatusCode?: {
            message?: string | undefined;
            userMessage?: string;
            details?: ErrorDetails | undefined;
            hint?: string | undefined;
            statusCode?: number;
        } | number,
        legacyErrors?: any
    ) {
        // LEGACY SUPPORT: AppError('message', 500, errors)
        if (typeof codeOrMessage === 'string' && !Object.values(ErrorCode).includes(codeOrMessage as ErrorCode)) {
            const message = codeOrMessage;
            const statusCode = typeof optionsOrStatusCode === 'number' ? optionsOrStatusCode : 500;

            // Infer error code from status code
            let inferredCode: ErrorCode;
            if (statusCode === 400) inferredCode = ErrorCode.VALIDATION_ERROR;
            else if (statusCode === 401) inferredCode = ErrorCode.AUTHENTICATION_REQUIRED;
            else if (statusCode === 403) inferredCode = ErrorCode.PERMISSION_DENIED;
            else if (statusCode === 404) inferredCode = ErrorCode.RESOURCE_NOT_FOUND;
            else if (statusCode === 409) inferredCode = ErrorCode.RESOURCE_CONFLICT;
            else inferredCode = ErrorCode.INTERNAL_ERROR;

            super(message);
            this.code = inferredCode;
            this.statusCode = statusCode;
            this.userMessage = message; // Use message as user message for legacy
            this.details = legacyErrors ? { legacyErrors } : undefined;
            this.hint = undefined;
            this.isOperational = true;
            Error.captureStackTrace(this, this.constructor);
            return;
        }

        // NEW FORMAT: AppError(ErrorCode, { options })
        const code = codeOrMessage as ErrorCode;
        const options = (typeof optionsOrStatusCode === 'object' ? optionsOrStatusCode : {}) || {};
        const metadata = ERROR_METADATA[code];
        const message = options.message || metadata.defaultMessage;

        super(message);

        this.code = code;
        this.statusCode = options.statusCode || metadata.httpStatus;
        this.userMessage = options.userMessage || metadata.defaultUserMessage;
        this.details = options.details;
        this.hint = options.hint;
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }

    /**
     * Converts error to structured response format
     */
    toJSON(): StructuredError {
        return {
            code: this.code,
            details: this.details,
            userMessage: this.userMessage,
            hint: this.hint,
        };
    }

    // ============ FACTORY METHODS ============

    static validation(message: string, details?: ErrorDetails): AppError {
        return new AppError(ErrorCode.VALIDATION_ERROR, { message, details });
    }

    static notFound(resource: string, id?: string): AppError {
        return new AppError(ErrorCode.RESOURCE_NOT_FOUND, {
            message: `${resource} not found`,
            userMessage: `The requested ${resource.toLowerCase()} could not be found.`,
            details: id ? { resource, id } : { resource },
        });
    }

    static permissionDenied(permission: string): AppError {
        const [module, action] = permission.split('.');
        return new AppError(ErrorCode.PERMISSION_DENIED, {
            message: `Access Denied`,
            userMessage: `You don't have permission to ${action} ${module}. Contact your workspace administrator.`,
            details: { permission, module, action },
            hint: `Required permission: ${permission}`,
        });
    }

    static unauthorized(message?: string): AppError {
        return new AppError(ErrorCode.AUTHENTICATION_REQUIRED, { message });
    }

    static conflict(message: string, details?: ErrorDetails): AppError {
        return new AppError(ErrorCode.RESOURCE_CONFLICT, { message, details });
    }

    static internal(message?: string): AppError {
        return new AppError(ErrorCode.INTERNAL_ERROR, { message });
    }
}
