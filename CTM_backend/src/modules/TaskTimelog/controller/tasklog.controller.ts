import { Response } from "express";
import { typedController } from "../../../utils/typedcontroller";
import TaskLogService from "../service/tasklog.service";
import {
  createTimelogSchema,
  updateTimelogSchema,
  listTimelogsSchema,
} from "../schema/tasklog.schema";
import { ApiResponse } from "../../../utils/ApiResponse";


class TaskLogController {
  // GET /tasks/:id/timelogs
  getTaskLogs = typedController(listTimelogsSchema)(
    async (req, res: Response) => {
      const { id } = req.params;

      const result = await TaskLogService.getTaskTimelogs(id);

      return ApiResponse.success(
        res,
        result,
        "Task logs fetched successfully"
      );
    }
  );

 
  // POST /tasks/:id/timelogs
  createTimelog = typedController(createTimelogSchema)(
    async (req, res: Response) => {
      const { id } = req.params;

      const result = await TaskLogService.createTimelog(
        id,
        req.body,
        req.user
      );

      return ApiResponse.success(
        res,
        result,
        "Time log created successfully",
        201
      );
    }
  );

  // PUT /timelogs/:id
  updateTimelog = typedController(updateTimelogSchema)(
    async (req, res: Response) => {
      const { id } = req.params;

      const result = await TaskLogService.updateTimelog(
        id,
        req.body,
        req.user
      );

      return ApiResponse.success(
        res,
        result,
        "Time log updated successfully"
      );
    }
  );
}

export default new TaskLogController();