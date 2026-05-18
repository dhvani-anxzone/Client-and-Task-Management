import { z } from "zod";

export const taskParamsSchema = {
  params: z.object({
    id: z.string().uuid(),
  }),
};

export const taskListQuerySchema = {
  query: z.object({
    page: z.coerce.number().optional(),
    limit: z.coerce.number().optional(),

    clientId:
      z.string().uuid().optional(),

    assigneeId:
      z.string().uuid().optional(),

    status:
      z.enum([
        "TODO",
        "IN_PROGRESS",
        "REVIEW",
        "COMPLETED",
        "CANCELLED"
      ]).optional(),
  }),
};

export const assignTaskSchema ={
  params: z.object({
    id: z.string().uuid(),
  }),

  body: z.object({
    userId:
      z.string().uuid(),
  }),
};

export const bulkAssignSchema = {
  body: z.object({
    taskIds:
      z.array(
        z.string().uuid()
      ).min(1),

    userId:
      z.string().uuid(),
  }),
};

export const updateTaskStatusSchema =
{
    params: z.object({
      id: z.string().uuid(),
    }),

    body: z.object({
      status: z.enum([
        "TODO",
        "IN_PROGRESS",
        "REVIEW",
        "DONE",
        "CANCELLED"
      ]),
    }),
  };

export const generateTasksSchema =
  {
    params: z.object({
      id: z.string().uuid(),
    }),
  };

export const estimateSchema = {
  params: z.object({
    id: z.string().uuid("Invalid task ID"),
  }),
  body: z.object({
    
    estimatedMinutes: z
      .number({
        error: "estimateTime required",
      })
      .int("Must be a whole number of minutes")
      .positive("Must be greater than 0"),
  }),
};