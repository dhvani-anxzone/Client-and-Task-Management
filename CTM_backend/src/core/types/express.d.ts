import { ActivityAction } from "../models/activitylog.model";
// Single source of truth for all Express.Request augmentations.

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        role: "ADMIN" | "MANAGER" | "DESIGNER";
      };

      /**
       * Attaches a fire-and-forget activity logger to the request.
       * Set by activityLogger middleware. Never throws — errors are
       * swallowed internally so log failures never crash the main flow.
       */
      logActivity?: (data: {
        action: ActivityAction;
        description: string;
        taskId?: string;
        metadata?: Record<string, any>;
      }) => void;

      file?: Express.Multer.File;
      files?:
        | Express.Multer.File[]
        | { [fieldname: string]: Express.Multer.File[] };
    }
  }
}

export {};