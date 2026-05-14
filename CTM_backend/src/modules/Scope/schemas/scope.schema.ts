import { z } from "zod";

export const createScopeSchema = 
{
  body: z.object({
    clientId: z.string().uuid(),

    month: z.string().min(1),

    items: z
      .array(
        z.object({
          service: z.object({
            name: z.string().min(1),

            platform: z.string().optional(),

            type: z.string().optional(),
          }),

          quantity: z.number().int().positive(),
        })
      )
      .min(1),
  }),
};

export const getScopeByIdSchema = {
  params: z.object({
    id: z.string().uuid(),
  }),
};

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
  }),
};

