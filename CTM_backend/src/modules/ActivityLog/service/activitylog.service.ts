import { ActivityAction} from "../../../models/activitylog.model";
import activityRepository from "../../../core/repositories/activitylog.repo";
import { FilterCondition, FilterOperator } from "../../../core/types/QueryTypes";
import { SortDirection } from "../../../core/types/QueryTypes";
import { GetActivityLogsQuery } from "../schema/activitylog.schema";
interface LogParams {
  action:      ActivityAction;
  description: string;
  userId?:     string | null | undefined;
  taskId?:     string | null | undefined;
  metadata?:   Record<string, any> | undefined;  
}

class ActivityService {

  // ─── WRITE — called via req.logActivity 
  async log(params: LogParams): Promise<void> {
    try {
       console.log("📝 Writing activity log:", params.action);
      await activityRepository.create({
        action:      params.action,
        description: params.description,
        userId:      params.userId  ?? null,
        taskId:      params.taskId  ?? null,
        metadata:    params.metadata ?? {},
      });
         console.log("✅ Activity log written successfully");
    } catch (error) {
      // never crash main flow because of log failure
      console.error("[ActivityLog] Failed to write log:", error);
    }
  }

  // ─── to show on dashboard
  async getLogs(query: GetActivityLogsQuery) {
    const filters: FilterCondition[] = [];

    if (query.userId) {
      filters.push({
        field:    "userId",
        operator: FilterOperator.EQ,
        value:    query.userId,
      });
    }

    if (query.taskId) {
      filters.push({
        field:    "taskId",
        operator: FilterOperator.EQ,
        value:    query.taskId,
      });
    }

    if (query.action) {
      filters.push({
        field:    "action",
        operator: FilterOperator.EQ,
        value:    query.action,
      });
    }

    // date range — uses FilterOperator 
    if (query.from) {
      filters.push({
        field:    "createdAt",
        operator: FilterOperator.GTE,
        value:    new Date(query.from + "T00:00:00.000Z"),
      });
    }

    if (query.to) {
      filters.push({
        field:    "createdAt",
        operator: FilterOperator.LTE,
        value:    new Date(query.to + "T23:59:59.999Z"),
      });
    }

    return activityRepository.findWithQuery({
      filters,
      pagination: {
        page:  query.page || 1,
        limit: query.limit || 20,
      },
      include: ["performer"], 
      sort: [{ field: "createdAt", direction: SortDirection.DESC }],
    });
  }

  // ─── Task timeline — chronological history of one task ────────
  async getTaskLogs(taskId: string) {
    return activityRepository.findAll(
      { taskId },
      {
        include: [
          {
            association: "performer",
            attributes: ["id", "name", "role"],
          },
        ],
        order: [["created_at", "ASC"]], // chronological for timeline
      }
    );
  }
}

export default new ActivityService();