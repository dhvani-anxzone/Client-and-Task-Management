import { Request, Response, NextFunction } from "express";
import activityService from "../modules/ActivityLog/service/activitylog.service";
import { Request as AppRequest } from "../core/types/auth.types";
import { ActivityAction } from "../models/activitylog.model";


export const activityLogger = (
  req: AppRequest,
  _res: Response,
  next: NextFunction
) => {
  req.logActivity = ({ action, description, taskId, metadata }) => {
    activityService.log({
      action,
      description,
      userId: req.user?.id ?? null,  
      taskId: taskId ?? null,
      metadata: metadata ?? {},
    });
  };

  next();
};