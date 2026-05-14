import { z } from "zod";
import { ActivityAction } from "../../../models/activitylog.model";
const ISO_DATE_REGEX = /^\d{2}-\d{2}-\d{4}$/;

const isoDateString = z
  .string()
  .regex(ISO_DATE_REGEX, "Expected DD-MM-YYYY")
  .refine((s) => !isNaN(Date.parse(s)), { message: "Invalid date" });

export const getActivityLogsSchema = {
  query: z.object({
    userId:  z.string().uuid().optional(),
    taskId:  z.string().uuid().optional(),
    action:  z.nativeEnum(ActivityAction).optional(),
    from:   isoDateString.optional(),   
    to:       isoDateString.optional(), 
    page:    z.coerce.number().int().positive().default(1),
    limit:  z.coerce.number().int().positive().max(100).default(20),
  }),
};

// used by typedController for GET /activity-logs/task/:taskId
export const getTaskLogsSchema = {
  params: z.object({
    taskId: z.string().uuid(),
  }),
};
export type GetActivityLogsQuery = z.infer<typeof getActivityLogsSchema.query>;