import { FollowUp } from "../../models/Followups.model";
import { BaseRepository } from "./BaseRepo";

class FollowUpRepository extends BaseRepository<FollowUp> {
  constructor() {
    super(FollowUp);
  }

  async findActiveByTaskId(taskId: string, options?: any) {
    return this.model.findOne({
      where: {
        taskId,
        resolvedAt: null,
      },
      ...options,
    });
  }

  async findActiveAlerts() {
    return this.model.findAll({
      where: {
        resolvedAt: null,
      },
      include: [
        {
          association: "task",
          include: ["client", "assignee"],
        },
      ],
      order: [["triggeredAt", "DESC"]],
    });
  }
}

export default new FollowUpRepository();
