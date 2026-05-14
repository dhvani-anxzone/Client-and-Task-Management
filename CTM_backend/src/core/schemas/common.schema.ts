import { z } from "zod";

// ─── Param Schemas ───────────────────────────────────────────────────────────

export const uuidParamSchema = {
  params: z.object({
    id: z.string().uuid()
  })
};

export const idParamSchema = {
  params: z.object({
    id: z.string().min(1)
  })
};

export const userParamSchema = {
  params: z.object({
    userId: z.string().uuid()
  })
};

export const taskParamSchema = {
  params: z.object({
    taskId: z.string().uuid()
  })
};

export const clientParamSchema = {
  params: z.object({
    clientId: z.string().uuid()
  })
};

// ─── Query Schemas ───────────────────────────────────────────────────────────

export const paginationQuerySchema = {
  query: z.object({
    page: z.coerce.number().min(1).default(1),

    limit: z.coerce.number()
      .min(1)
      .max(100)
      .default(10),

    search: z.string().optional(),

    sortBy: z.string().optional(),

    order: z.enum(["asc", "desc"]).default("desc")
  })
};