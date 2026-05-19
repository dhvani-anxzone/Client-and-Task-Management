import sequelize from "../../../config/database";
import { AppError } from "../../../core/error/AppError";
import tasklogRepo from "../../../core/repositories/tasklog.repo";
import taskRepo from "../../../core/repositories/task.repo";
import followupRepo from "../../../core/repositories/followup.repo";
import activitylogRepo from "../../../core/repositories/activitylog.repo";
import { ActivityAction } from "../../../models/activitylog.model";

function calcDuration(start: Date, end: Date): number {
  return Math.round((end.getTime() - start.getTime()) / 60_000);
}

class TaskLogService {
  async checkAndTriggerOverrun(taskId: string, performerId: string, transaction?: any) {
    const task = await taskRepo.findById(taskId, { transaction });
    if (!task || !task.estimatedMinutes) return;

    const totalLogged = await tasklogRepo.sumDuration(taskId, transaction);
    if (totalLogged >= task.estimatedMinutes) {
      const existing = await followupRepo.findActiveByTaskId(taskId, { transaction });
      if (!existing) {
        await followupRepo.create({
          taskId,
          triggeredAt: new Date(),
        }, { transaction });

        await activitylogRepo.create({
          action: ActivityAction.FOLLOWUP_TRIGGERED,
          description: `Task "${task.title}" has overrun its estimate of ${task.estimatedMinutes} minutes (${totalLogged} minutes logged).`,
          taskId,
          userId: performerId,
          metadata: {
            totalLogged,
            estimatedMinutes: task.estimatedMinutes,
          },
        }, { transaction });
      }
    }
  }
  // ─── GET /tasks/:id/timelogs 

  async getTaskTimelogs(taskId: string) {
    // Verify task exists first
    const task = await taskRepo.findById(taskId);
    if (!task) throw AppError.notFound("Task", taskId);

    const logs = await tasklogRepo.findByTaskId(taskId);
    const totalTime = await tasklogRepo.sumDuration(taskId);

    const variance =
      task.estimatedMinutes !== null
        ? totalTime - task.estimatedMinutes
        : null;

    return {
      taskId,
      estimatedMinutes: task.estimatedMinutes ?? null,
      totalTime,
      variance,
      logs,
    };
  }

  // ─── PUT /tasks/:id/estimate 

  async setEstimate(
    taskId: string,
    estimatedMinutes: number,
    currentUser: any
  ) {
    const task = await taskRepo.findById(taskId);
    if (!task) throw AppError.notFound("Task", taskId);

    // Only the assigned designer (or admin/manager) can set the estimate
    const isAssignee = task.assignedTo === currentUser.id;
    const isPrivileged = ["ADMIN", "MANAGER"].includes(currentUser.role);

    if (!isAssignee && !isPrivileged) {
      throw AppError.permissionDenied(
        "Only the assigned designer can set the estimate"
      );
    }

    const transaction = await sequelize.transaction();
    try {
      await taskRepo.update(
        { id: taskId },
        { estimatedMinutes },
        { transaction }
      );
      await transaction.commit();
      return taskRepo.findById(taskId);
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  }

  // ─── POST /tasks/:id/timelogs

  async createTimelog(
    taskId: string,
    data: {
      description?: string;
      startTime: string;
      endTime: string;
    },
    currentUser: any
  ) {
    const task = await taskRepo.findById(taskId);
    if (!task) throw AppError.notFound("Task", taskId);

    const start = new Date(data.startTime);
    const end = new Date(data.endTime);

    // Guard: start < end (also validated in schema, double-checked here)
    if (start >= end) {
     throw AppError.validation("startTime must be before endTime", {
    startTime: data.startTime,
    endTime: data.endTime,
  });
    }

    // Overlap check across existing logs for this task
    const overlaps = await tasklogRepo.findOverlapping(
      taskId,
      start,
      end
    );
    if (overlaps.length > 0) {
      throw AppError.conflict(
        "This time range overlaps with an existing log entry"
      );
    }

    const duration = calcDuration(start, end);

    const transaction = await sequelize.transaction();
    try {
      const log = await tasklogRepo.create(
        {
          taskId,
          userId: currentUser.id,
          description: data.description ?? null,
          startTime: start,
          endTime: end,
          duration,
        },
        { transaction }
      );
      
      await this.checkAndTriggerOverrun(taskId, currentUser.id, transaction);
      
      await transaction.commit();
      return log;
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  }

  // ─── PUT /timelogs/:id 

  async updateTimelog(
    timelogId: string,
    data: {
      description?: string;
      startTime?: string;
      endTime?: string;
    },
    currentUser: any
  ) {
    const log = await tasklogRepo.findById(timelogId);
    if (!log) throw AppError.notFound("TimeLog", timelogId);

    // Only the log's owner (or admin/manager) can edit it
    const isOwner = log.userId === currentUser.id;
    const isPrivileged = ["ADMIN", "MANAGER"].includes(currentUser.role);
    if (!isOwner && !isPrivileged) {
      throw AppError.permissionDenied(
        "You can only edit your own time logs"
      );
    }

    // Resolve the new start/end (fall back to stored values)
    const newStart = data.startTime ? new Date(data.startTime) : log.startTime;
    const newEnd = data.endTime ? new Date(data.endTime) : log.endTime;

    if (newStart >= newEnd) {
      throw AppError.validation("startTime must be before endTime");
    }

    // Overlap check — exclude this log from the check
    const overlaps = await tasklogRepo.findOverlapping(
      log.taskId,
      newStart,
      newEnd,
      timelogId
    );
    if (overlaps.length > 0) {
      throw AppError.conflict(
        "The updated time range overlaps with an existing log entry"
      );
    }

    const duration = calcDuration(newStart, newEnd);

    const transaction = await sequelize.transaction();
    try {
      await tasklogRepo.update(
        { id: timelogId },
        {
          ...(data.description !== undefined && {
            description: data.description,
          }),
          startTime: newStart,
          endTime: newEnd,
          duration,
        },
        { transaction }
      );
      
      await this.checkAndTriggerOverrun(log.taskId, currentUser.id, transaction);
      
      await transaction.commit();
      return tasklogRepo.findById(timelogId);
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  }
}

export default new TaskLogService();