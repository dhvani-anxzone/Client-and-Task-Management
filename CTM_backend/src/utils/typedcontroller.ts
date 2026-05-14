import { Request, Response, NextFunction } from "express";
import { RequestSchema, InferRequest } from "../core/types/schema";
import { Request as AppRequest } from "../core/types/auth.types";
/**
 * Controller Wrapper for End-to-End Type Safety and Automatic Validation
 */
export const typedController =
    <T extends RequestSchema>(schema: T) =>
        (handler: (
            req: AppRequest & InferRequest<T>,
            res: Response,
            next: NextFunction
        ) => Promise<any>) =>
            async (req: AppRequest, res: Response, next: NextFunction) => {
                try {
                    console.log("Validating request with schema:", schema);
                    // 1. Validate Body
                    if (schema.body) {
                        req.body = await schema.body.parseAsync(req.body);
                    }
                    // 2. Validate Query
                    if (schema.query) {
                        const parsedQuery = await schema.query.parseAsync(req.query);
                        Object.defineProperty(req, 'query', {
                            value: parsedQuery,
                            writable: true,
                            configurable: true
                        });
                    }
                    // 3. Validate Params
                    if (schema.params) {
                        const parsedParams = await schema.params.parseAsync(req.params);
                        Object.defineProperty(req, 'params', {
                            value: parsedParams,
                            writable: true,
                            configurable: true
                        });
                    }

                    console.log("Request is valid. Executing handler...");
                    // 4. Execute Handler with full type safety
                    return await handler(
                        req as AppRequest & InferRequest<T>, res, next);
                } catch (error) {
                    console.error("Error in typed controller:", error);
                    return next(error);
                }
            };
