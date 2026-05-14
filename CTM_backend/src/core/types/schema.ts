import { z } from "zod";

/**
 * Defines a structural schema for a request
 */
export type RequestSchema = {
    body?: z.ZodTypeAny;
    query?: z.ZodTypeAny;
    params?: z.ZodTypeAny;
};

/**
 * Infers TypeScript types from a Zod RequestSchema
 */
export type InferRequest<T extends RequestSchema> = {
    body: T["body"] extends z.ZodTypeAny ? z.infer<T["body"]> : any;
    query: T["query"] extends z.ZodTypeAny ? z.infer<T["query"]> : any;
    params: T["params"] extends z.ZodTypeAny ? z.infer<T["params"]> : any;
};
