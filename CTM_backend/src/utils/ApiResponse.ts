import { Response } from 'express';

export class ApiResponse {
    static success<T>(
        res: Response,
        data: T, 
        message: string = 'Success', 
        statusCode: number = 200
    ) {
        return res.status(statusCode).json({
            status: 'success',
            message,
            data,
        });
    }

    static error(
        res: Response, 
        message: string = 'Error', 
        statusCode: number = 500, 
        errors: any = null
    ) {
        return res.status(statusCode).json({
            status: 'error',
            message,
            errors, 
            data: null 
        });
    }
}
