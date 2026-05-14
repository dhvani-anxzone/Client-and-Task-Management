import { Request as ExpressRequest } from "express";
import { ActivityAction } from "../../models/activitylog.model";
export type UserRole = "ADMIN" | "MANAGER" | "DESIGNER";
export interface UserContext {
  id: string;
  email: string;
  role: UserRole;
}

export type Request = ExpressRequest & {
  user?: UserContext;
  logActivity?: (data: {
    action:      ActivityAction;
    description: string;
    taskId?:     string;
    metadata?:   Record<string, any>;
  }) => void;
};