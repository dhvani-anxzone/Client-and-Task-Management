import { Response, NextFunction } from "express";
import { typedController } from "../../../utils/typedcontroller";
import { Request as AppRequest } from "../../../core/types/auth.types";
import { ApiResponse } from "../../../utils/ApiResponse";
import activityService from "../service/activitylog.service";
import {
  getActivityLogsSchema,
  getTaskLogsSchema,
} from "../schema/activitylog.schema";
console.log("✅ ActivityController file loaded");
class ActivityController {

  // GET /activity-logs
  getLogs = typedController(getActivityLogsSchema)(
    async (req, res: Response, next: NextFunction) => {
  
      console.log("Query params:", req.query);
      const data = await activityService.getLogs(req.query);
         console.log("✅ Service returned:", JSON.stringify(data));
      return ApiResponse.success(res, data, "Activity logs fetched successfully");
    }
  );

  // GET /activity-logs/task/:taskId
  getTaskLogs = typedController(getTaskLogsSchema)(
    async (req, res: Response, next: NextFunction) => {
      console.log("✅ getTaskLogs handler hit");
      console.log("Task ID:", req.params.taskId);

      const data = await activityService.getTaskLogs(req.params.taskId);
        console.log("✅ Service returned:", JSON.stringify(data));
      return ApiResponse.success(res, data, "Task activity logs fetched successfully");
    }
  );
}

export default new ActivityController();