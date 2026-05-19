import { z } from "zod";
import { paginationQuerySchema } from "../../../core/schemas/common.schema";

const fileSchema = z
  .object({
    mimetype: z.string(),
    size: z.number(),
    path: z.string(), // cloudinary url
    originalname: z.string().optional(),
  })
  .optional()
  .refine((file) => {
    if (!file) return true;

    const allowed = ["image/jpeg", "image/png", "image/jpg"];
    return allowed.includes(file.mimetype);
  }, "Only JPG/PNG allowed")
  .refine((file) => {
    if (!file) return true;
    return file.size <= 5 * 1024 * 1024;
  }, "Max file size is 5MB");

export const createClientSchema = {
  body: z.object({
    name: z.string()
      .min(2, "Name must be at least 2 characters")
      .max(100),

    contactPerson: z.string()
      .min(2, "Contact person is required")
      .max(100),

    email: z.string()
      .email("Invalid email address"),
    contactPhone: z.string().optional(),
    file: fileSchema,
  }),
};

export const updateClientSchema = {
   params: z.object({
    id: z.string().uuid(),
  }),
  body: createClientSchema.body.partial(),
};

export const clientListQuerySchema = {
   query: paginationQuerySchema.query.extend({
    status: z.enum(["active", "inactive"]).optional(),
  }),
};

export const clientParamsSchema = {
  params: z.object({
    id: z.string().uuid(),
  }),
};

export type CreateClientInput =
  z.infer<typeof createClientSchema.body>;

export type UpdateClientInput =
  z.infer<typeof updateClientSchema.body>;

export type ClientListQuery =
  z.infer<typeof clientListQuerySchema.query>;