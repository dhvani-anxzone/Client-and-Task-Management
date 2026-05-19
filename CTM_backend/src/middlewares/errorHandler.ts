import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { AppError } from '../core/error/AppError';
import { ErrorCode } from "../core/error/ErrorCodes"

/**
 * Global Error Handler
 * Formats all errors into a consistent structured response format
 */
export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error('❌ GLOBAL ERROR HANDLER:', err);

    // AppError - already structured
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            status: 'error',
            message: err.message,
            errors: err.toJSON(),
            data: null,
        });
    }

    // Zod Validation Errors
    if (err instanceof z.ZodError) {
        const details = err.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message,
        }));
        return res.status(400).json({
            status: 'error',
            message: 'Validation Error',
            errors: {
                code: ErrorCode.VALIDATION_ERROR,
                details: { fields: details },
                userMessage: 'Please check your input and correct the highlighted errors.',
                hint: 'Review the field-specific errors in details.fields',
            },
            data: null,
        });
    }


    // Sequelize Validation Errors
    if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
        const details = err.errors?.map((e: any) => ({
            field: e.path,
            message: e.message,
        })) || [];
        return res.status(400).json({
            status: 'error',
            message: err.name === 'SequelizeUniqueConstraintError' ? 'Duplicate Entry' : 'Validation Error',
            errors: {
                code: err.name === 'SequelizeUniqueConstraintError' ? ErrorCode.DUPLICATE_ENTRY : ErrorCode.VALIDATION_ERROR,
                details: { fields: details },
                userMessage: err.name === 'SequelizeUniqueConstraintError'
                    ? 'This record already exists.'
                    : 'Please check your input.',
            },
            data: null,
        });
    }

    // Sequelize Foreign Key Errors
    if (err.name === 'SequelizeForeignKeyConstraintError') {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid Reference',
            errors: {
                code: ErrorCode.VALIDATION_ERROR,
                details: { constraint: err.index },
                userMessage: 'The referenced record does not exist.',
            },
            data: null,
        });
    }

    // JSON Parse Errors
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            status: 'error',
            message: 'Invalid JSON',
            errors: {
                code: ErrorCode.INVALID_INPUT,
                userMessage: 'The request body contains invalid JSON.',
                hint: 'Ensure your request body is valid JSON format.',
            },
            data: null,
        });
    }

    // JWT/Auth Errors
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
        return res.status(401).json({
            status: 'error',
            message: err.name === 'TokenExpiredError' ? 'Session Expired' : 'Invalid Token',
            errors: {
                code: err.name === 'TokenExpiredError' ? ErrorCode.TOKEN_EXPIRED : ErrorCode.INVALID_TOKEN,
                userMessage: err.name === 'TokenExpiredError'
                    ? 'Your session has expired. Please log in again.'
                    : 'Your authentication is invalid. Please log in again.',
            },
            data: null,
        });
    }

    // Sequelize Generic Database / Connection Errors
    if (err.name?.startsWith('Sequelize') || err.name === 'SequelizeDatabaseError') {
        return res.status(500).json({
            status: 'error',
            message: 'Database Error',
            errors: {
                code: ErrorCode.INTERNAL_ERROR,
                userMessage: 'A database error occurred. Please try again later.',
            },
            data: null,
        });
    }

    // Default: Internal Server Error
    return res.status(500).json({
        status: 'error',
        message: 'Internal Server Error',
        errors: {
            code: ErrorCode.INTERNAL_ERROR,
            userMessage: 'Something went wrong. Please try again later.',
        },
        data: null,
    });
};
