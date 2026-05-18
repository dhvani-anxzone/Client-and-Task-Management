import { z } from "zod";

//  Shared params 

export const taskParamsSchema = {
  params: z.object({
    id: z.string().uuid("Invalid task ID"),
  }),
};

export const timelogParamsSchema = {
  params: z.object({
    id: z.string().uuid("Invalid time-log ID"),
  }),
};




// Create time log
// POST /tasks/:id/timelogs

export const createTimelogSchema = {
  params: z.object({
    id: z.string().uuid("Invalid task ID"),
  }),
  body: z
    .object({
      description: z.string().trim().optional(),
      startTime: z.string().datetime({ message: "startTime must be ISO 8601" }),
      endTime: z.string().datetime({ message: "endTime must be ISO 8601" }),
    })
    .superRefine((data, ctx) => {
      if (new Date(data.startTime) >= new Date(data.endTime)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["endTime"],
          message: "endTime must be after startTime",
        });
      }
    }),
};

// Update time log
// PUT /timelogs/:id

export const updateTimelogSchema = {
  params: z.object({
    id: z.string().uuid("Invalid time-log ID"),
  }),
  body: z
    .object({
      description: z.string().trim().optional(),
      startTime: z
        .string()
        .datetime({ message: "startTime must be ISO 8601" })
        .optional(),
      endTime: z
        .string()
        .datetime({ message: "endTime must be ISO 8601" })
        .optional(),
    })
    .superRefine((data, ctx) => {
      if (
        data.startTime &&
        data.endTime &&
        new Date(data.startTime) >= new Date(data.endTime)
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["endTime"],
          message: "endTime must be after startTime",
        });
      }
    }),
};

// List time logs 
// GET /tasks/:id/timelogs 

export const listTimelogsSchema = {
  params: z.object({
    id: z.string().uuid("Invalid task ID"),
  }),
};