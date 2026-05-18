import { ApiResponse } from "../../../utils/ApiResponse";

import { typedController } from "../../../utils/typedcontroller";

import taskService from "../services/task.service";

import {
  taskListQuerySchema,
  taskParamsSchema,
  assignTaskSchema,
  bulkAssignSchema,
  updateTaskStatusSchema,
  generateTasksSchema,
  estimateSchema
} from "../schema/task.schema";
import { ActivityAction } from "../../../models/activitylog.model";

class TaskController {

    // GET /tasks List tasks with filters
   
  getAll = typedController({
    query: taskListQuerySchema.query,
  })(async (req, res) => {

    const tasks = await taskService.getTasks(
        req.query,
        req.user,
      );

    return ApiResponse.success(
      res,
      tasks,
      "Tasks fetched successfully"
    );
  });

  // GET /tasks/:id Get single task
  getOne = typedController({
    params: taskParamsSchema.params,
  })(async (req, res) => {

    const task = await taskService.getTaskById(
        req.params.id
      );

    return ApiResponse.success(
      res,
      task,
      "Task fetched successfully"
    );
  });

  /**
   * PUT /tasks/:id/assign  Assign task manually
   */
  assign = typedController({
    params: assignTaskSchema.params,
    body: assignTaskSchema.body,
  })(async (req, res) => {

    const task = await taskService.assignTask(
        req.params.id,
        req.body.userId,
        req.user,
      );
       console.log("🔍 req.logActivity exists?", typeof req.logActivity);
      req.logActivity?.({
        action: ActivityAction.TASK_ASSIGNED,
        description: `Task assigned to user ${req.body.userId}`,
        taskId: req.params.id,
        metadata: {
          assignedTo: req.body.userId,
          assignedBy: req.user?.id,
        },
      });

    return ApiResponse.success(
      res,
      task,
      "Task assigned successfully"
    );
  });

  /**
   * POST /tasks/bulkassign
   * Bulk assign tasks
   */
  bulkAssign = typedController({
    body: bulkAssignSchema.body,
  })(async (req, res) => {

    const result =
      await taskService.bulkAssignTasks(
        req.body.taskIds,
        req.body.userId,
        req.user,
      );
      req.logActivity?.({
      action:      ActivityAction.TASK_BULK_ASSIGNED,
      description: `${req.body.taskIds.length} tasks bulk assigned to user ${req.body.userId}`,
      metadata: {
        taskIds:    req.body.taskIds,
        assignedTo: req.body.userId,
        assignedBy: req.user?.id,
        count:      req.body.taskIds.length,
      },
    });
      
    return ApiResponse.success(
      res,
      result,
      "Tasks assigned successfully"
    );
  });

  /**
   * PUT /tasks/:id/status
   * Update task status
   */
  updateStatus = typedController({
    params: updateTaskStatusSchema.params,
    body: updateTaskStatusSchema.body,
  })(async (req, res) => {

    const task =
      await taskService.updateTaskStatus(
        req.params.id,
        req.body.status,
        req.user,
      );
req.logActivity?.({
      action:      ActivityAction.STATUS_CHANGED,
      description: `Task status changed to ${req.body.status}`,
      taskId:      req.params.id,
      metadata: {
        newStatus:  req.body.status,
        changedBy:  req.user?.id,
      },
    });
    return ApiResponse.success(
      res,
      task,
      "Task status updated successfully"
    );
  });
// POST /tasks/generatetasks/:id  Generate tasks from scope item
   
  generateTasks = typedController({
    params: generateTasksSchema.params,
  })(async (req, res) => {

  console.log("📥 Controller hit: generateTasks");
  console.log("➡️ Params:", req.params);
    const tasks = await taskService.generateTasksFromScopeItem(
          req.params.id
        );
 console.log("📤 Response tasks count:", tasks.length);
  req.logActivity?.({
      action:      ActivityAction.TASK_GENERATED,
      description: `${tasks.length} tasks generated from scope item ${req.params.id}`,
      metadata: {
        scopeItemId:    req.params.id,
        generatedCount: tasks.length,
        generatedBy:    req.user?.id,
      },
    })
    return ApiResponse.success(
      res,
      tasks,
      "Tasks generated successfully"
    );
  });

 setEstimate = typedController({
  params: estimateSchema.params,
  body: estimateSchema.body,
})(async (req, res) => {
  const { id } = req.params;
  const { estimatedMinutes } = req.body;

  const result = await taskService.setEstimate(
    id,
    estimatedMinutes,
    req.user
  );

  return ApiResponse.success(
    res,
    result,
    "Estimate set successfully"
  );
});
}

export default new TaskController();