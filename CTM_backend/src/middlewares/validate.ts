import {
  Request,
  Response,
  NextFunction,
} from "express";

import { ZodError } from "zod";

import { RequestSchema } from "../core/types/schema";

import { ApiResponse } from "../utils/ApiResponse";

/**
 * Generic Zod Validation Middleware
 */
export const validate =
  <T extends RequestSchema>(schema: T) =>
  async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      // Validate body
      console.log("Validating request body with schema:", schema.body);
      if (schema.body) {
        req.body = await schema.body.parseAsync(
          req.body
        );
        console.log("Request body is valid:", req.body);
      }

      // Validate query
      console.log("Validating request query with schema:", schema.query);
      if (schema.query) {
        req.query = await schema.query.parseAsync(
          req.query
        ) as any;
        console.log("Request query is valid:", req.query);
      }

      // Validate params
      console.log("Validating request params with schema:", schema.params);
      if (schema.params) {
        req.params = await schema.params.parseAsync(
          req.params
        ) as any;
        console.log("Request params are valid:", req.params);
      }

      return next();
    } catch (error) {
      // Zod validation error
      if (error instanceof ZodError) {
        return ApiResponse.error(
          res,
          "Validation failed",
          400,
          error.flatten()
        );
      }

      // Unknown error
      return next(error);
    }
  };