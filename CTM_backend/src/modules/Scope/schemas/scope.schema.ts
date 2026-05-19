import { z } from "zod";

const serviceSchema = z.object({
  name: z.string().min(1),
  platform: z.string().optional(),
  type: z.string().optional(),
});

const statusSchema = z.enum(["Draft", "In Progress", "Pending Review", "Approved"]);
export const createScopeSchema = 
{
  body: z.object({
    clientId: z.string().uuid(),

    month: z.string()
      .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "month must be in YYYY-MM format"),

    repeatAll: z.boolean().optional(),

    items: z
      .array(
        z.object({
          service: serviceSchema,
          quantity: z.number().int().positive(),
          isRepeat: z.boolean().optional(),
          status: statusSchema.optional().default('Draft'),
        })
      ).optional().default([])
  }),
};

export const getScopeByIdSchema = {
  params: z.object({
    id: z.string().uuid(),
  }),
};

// ─── POST /scopes/:scopeId/items  
export const addScopeItemSchema = {
  params: z.object({
    scopeId: z.string().uuid(),
  }),
  body: z.object({
    service: serviceSchema,
    quantity: z.number().int().positive(),
    isRepeat: z.boolean().optional(),
    status: statusSchema.optional().default('Draft'),
  }),
};

// ─── PUT /scope-items/:scopeId/:itemId
export const updateScopeItemSchema = {
  params: z.object({
    scopeId: z.string().uuid(),
    itemId: z.string().uuid(),
  }),

  body: z.object({
    service: z
      .object({
        name: z.string().optional(),

        platform: z.string().optional(),

        type: z.string().optional(),
      })
      .optional(),

    quantity: z.number().int().positive().optional(),
    isRepeat: z.boolean().optional(),
    status: statusSchema.optional(),
  }),
};
// ─── POST /scopes/month 
 
export const getScopesByMonthSchema = {
  query: z.object({
    month: z
      .string()
      .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "month must be in YYYY-MM format"),
  }),
};
