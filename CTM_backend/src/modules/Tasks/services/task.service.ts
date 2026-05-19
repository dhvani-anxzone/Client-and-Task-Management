import sequelize from "../../../config/database";
import { Op } from "sequelize";
import { AppError } from "../../../core/error/AppError";
import taskRepository from "../../../core/repositories/task.repo";
import scopeItemRepository from "../../../core/repositories/scopeitem.repo";
import userRepository from "../../../core/repositories/userRepo";
import { FilterCondition, FilterOperator } from "../../../core/types/QueryTypes";
import followupRepo from "../../../core/repositories/followup.repo";
import activitylogRepo from "../../../core/repositories/activitylog.repo";
import { ActivityAction } from "../../../models/activitylog.model";
import { Role } from "../../../models/role.model";

class TaskService {

  // GET ALL TASKS
  async getTasks(query: any, currentUser: any) {

    const filters: FilterCondition[] = [];

    const roleRecord = await Role.findOne({ where: { name: currentUser.role } });
    if (roleRecord && roleRecord.taskTypeScope) {
      filters.push({
        field: "type",
        operator: FilterOperator.IN,
        value: roleRecord.taskTypeScope,
      });
    }

  if (currentUser.role === "DESIGNER" || currentUser.role === "DEVELOPER") {
    filters.push({
      field: "assignedTo",
      operator: FilterOperator.EQ,
      value: currentUser.id,
    });
  }
    if (query.clientId) {
      filters.push({
        field: "clientId",
        operator: FilterOperator.EQ,
        value: query.clientId,
      });
    }

    if (query.assigneeTo) {
      filters.push({
        field: "assignedTo",
        operator: FilterOperator.EQ,
        value: query.assigneeTo,
      });
    }

    if (query.status) {
      filters.push({
        field: "status",
        operator: FilterOperator.EQ,
        value: query.status,
      });
    }

    return taskRepository.findWithQuery({
      filters,
      pagination: {
        page: Number(query.page) || 1,
        limit: Number(query.limit) || 10,
      },
      include: ["client", "assignee", "scopeItem"],
    });
  }

  // GET SINGLE TASK
  async getTaskById(id: string) {

    const task =
      await taskRepository.findById(id, {
        include: ["client", "assignee", "scopeItem"],
      });

    if (!task) {
      throw AppError.notFound("Task", id);
    }

    return task;
  }

  // ASSIGN TASK 
  async assignTask(taskId: string, userId: string, currentUser: any) {
      if (!["ADMIN", "MANAGER"].includes(currentUser.role)) {
          throw AppError.permissionDenied("You cannot assign tasks");
    }
    const transaction = await sequelize.transaction();

    try {

      const user = await userRepository.findById(userId);

      if (!user) {
        throw AppError.notFound("User", userId);
      }
    const task = await taskRepository.findById(taskId);

    if (!task) {
      throw AppError.notFound("Task", taskId);
    }
      const [updatedCount] = await taskRepository.update(
      { id: taskId },       
      { assignedTo: userId },
      { transaction }
      );
      if (updatedCount === 0) {
      throw AppError.notFound("Task", taskId);
    }

      await transaction.commit();

      return taskRepository.findById(taskId);
    } catch (error) {

      await transaction.rollback();
      throw error;
    }
  }

  // BULK ASSIGN 
  async bulkAssignTasks(taskIds: string[], userId: string, currentUser: any) {
    if (!["ADMIN", "MANAGER"].includes(currentUser.role)) {
      throw AppError.permissionDenied("You cannot assign tasks");
    }
    const transaction = await sequelize.transaction();

    try {

      const user = await userRepository.findById(userId);

      if (!user) {
        throw AppError.notFound("User", userId);
      }

      const result = await taskRepository.update(
          {
            id: { [Op.in]: taskIds },
          },
          {
            assignedTo: userId,
          },
          { transaction }
        );

      await transaction.commit();

      return {
        assignedCount: result[0],
      };

    } catch (error) {

      await transaction.rollback();
      throw error;
    }
  }

  // UPDATE STATUS
  async updateTaskStatus(taskId: string, status: string, currentUser: any) {

    const transaction = await sequelize.transaction();

    try {

      const task = await taskRepository.findById(taskId);

      if (!task) {
        throw AppError.notFound("Task", taskId);
      }
      if (
        (currentUser.role === "DESIGNER" || currentUser.role === "DEVELOPER") &&
        task.assignedTo !== currentUser.id
      ) {
        throw AppError.permissionDenied("You can update only your tasks");
      }

      const reviewSentAt = status === "REVIEW" ? new Date() : null;

      await taskRepository.update(
        { id: taskId },
        { status, reviewSentAt },
        { transaction }
      );

      if (status === "COMPLETED" || status === "CANCELLED") {
        const activeFollowUp = await followupRepo.findActiveByTaskId(taskId);
        if (activeFollowUp) {
          activeFollowUp.resolvedAt = new Date();
          await activeFollowUp.save({ transaction });

          await activitylogRepo.create({
            action: ActivityAction.FOLLOWUP_RESOLVED,
            description: `Alert resolved: Task "${task.title}" has been set to status ${status}.`,
            taskId,
            userId: currentUser.id,
            metadata: {
              resolvedStatus: status,
            },
          }, { transaction });
        }
      }

      await transaction.commit();

      return this.getTaskById(taskId);

    } catch (error) {

      await transaction.rollback();
      throw error;
    }
  }

  // GENERATE TASKS FROM SCOPE ITEM 
  async generateTasksFromScopeItem(scopeItemId: string) {
 console.log("[START] Generate Tasks");
    const transaction = await sequelize.transaction();

    try {
      console.log(" Fetching scope item...");
      const scopeItem = await scopeItemRepository.findById(
          scopeItemId,
          {  include: [
              {
                association: "scope",
              },
            ],
          }
        );
  console.log("📦 scopeItem:", scopeItem?.toJSON?.() || scopeItem);
      if (!scopeItem) {
        throw AppError.notFound(
          "Scope Item",
          scopeItemId
        );
      }
// console.log("📊 Checking existing tasks count...");
      const existingCount = await taskRepository.count({
          scopeItemId,
        });
      const remaining = scopeItem.quantity - existingCount;

      if (remaining <= 0) {
         console.log("⚠️ No tasks to generate");
        throw AppError.conflict(
          "Tasks already generated"
        );
      }

      const tasksPayload = [];
// console.log("🛠 Generating tasks payload...");
      for (let i = existingCount + 1; i <= scopeItem.quantity; i++) {

        const task = {
          clientId:
            scopeItem.scope.clientId,
          scopeItemId: scopeItem.id,
          title:
            `${scopeItem.service.name} ${i}`,
          description:
            `${scopeItem.service.name} task ${i}`,
          status: "TODO",
        };
        // console.log(`Task ${i}:`, task);
        tasksPayload.push(task);
      }
//  console.log("📦 Final payload:", tasksPayload);

    // console.log("💾 Saving tasks to DB...");
      const tasks = await taskRepository.bulkCreate(
          tasksPayload,
          { transaction }
        );
//  console.log("✅ Tasks created:", tasks.length);
      await transaction.commit();
  //  console.log("🎉 [SUCCESS] Tasks generated");
      return tasks;

    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async setEstimate(
  taskId: string,
  estimatedMinutes: number,
  currentUser: any
) {
  const task = await taskRepository.findById(taskId);

  if (!task) {
    throw AppError.notFound("Task", taskId);
  }

  const isAssignee = task.assignedTo === currentUser.id;
  const isPrivileged = ["ADMIN", "MANAGER"].includes(currentUser.role);

  if (!isAssignee && !isPrivileged) {
    throw AppError.permissionDenied("tasks.setEstimate");
  }

  const transaction = await sequelize.transaction();

  try {
    
    await taskRepository.update(
      { id: taskId },
      { estimatedMinutes },
      { transaction }
    );

    await transaction.commit();

    return this.getTaskById(taskId);
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
}

  async getActiveFollowUps(currentUser: any) {
    const roleRecord = await Role.findOne({ where: { name: currentUser.role } });
    const taskTypeScope = roleRecord?.taskTypeScope;

    let activeOverruns = await followupRepo.findActiveAlerts();

    if (currentUser?.role === "DESIGNER" || currentUser?.role === "DEVELOPER") {
      activeOverruns = activeOverruns.filter(
        (alert) => alert.task && alert.task.assignedTo === currentUser.id
      );
    } else if (taskTypeScope) {
      activeOverruns = activeOverruns.filter(
        (alert) => alert.task && taskTypeScope.includes(alert.task.type)
      );
    }

    const threeDaysAgo = new Date();
    threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

    const reviewWhere: any = {
      status: "REVIEW",
      reviewSentAt: {
        [Op.lte]: threeDaysAgo,
      },
    };

    if (currentUser?.role === "DESIGNER" || currentUser?.role === "DEVELOPER") {
      reviewWhere.assignedTo = currentUser.id;
    } else if (taskTypeScope) {
      reviewWhere.type = {
        [Op.in]: taskTypeScope,
      };
    }

    const reviewTasks = await taskRepository.findAll(
      reviewWhere,
      {
        include: ["client", "assignee"],
      }
    );

    const mappedReviews = reviewTasks.map((task) => ({
      id: `review-${task.id}`,
      type: "REVIEW_OVERDUE",
      taskId: task.id,
      triggeredAt: task.reviewSentAt,
      resolvedAt: null,
      message: `Task "${task.title}" has been in review for 3+ days. Client follow-up required.`,
      task,
    }));

    // Merge static alerts and dynamic review warnings, sorted by triggeredAt DESC
    const merged = [...activeOverruns, ...mappedReviews];
    merged.sort((a: any, b: any) => {
      const timeA = new Date(a.triggeredAt).getTime();
      const timeB = new Date(b.triggeredAt).getTime();
      return timeB - timeA;
    });

    return merged;
  }
}

export default new TaskService();