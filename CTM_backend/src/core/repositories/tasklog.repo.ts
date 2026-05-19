import { Op } from "sequelize";
import { TaskLog } from "../../models/tasklog.model";
import { User } from "../../models/users.model";
import { BaseRepository } from "./BaseRepo";

class TaskLogRepository extends BaseRepository<TaskLog> {
  constructor() {
    super(TaskLog);
  }
// with include + ordering
  async findByTaskId(taskId: string) {
    return this.model.findAll({
      where: { taskId },
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "name", "email"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });
  }

  async findById(id: string) {
    return this.model.findByPk(id, {
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "name", "email"],
        },
      ],
    });
  }
//  (aggregation)
  async sumDuration(taskId: string, transaction?: any): Promise<number> {
    const result = await this.model.sum("duration", {
      where: { taskId },
      transaction,
    });
    return result ?? 0;
  }
  async findOverlapping(
    taskId: string,
    startTime: Date,
    endTime: Date,
    excludeId?: string
  ) {
    const where: any = {
      taskId,
      startTime: { [Op.lt]: endTime },
      endTime: { [Op.gt]: startTime },
    };

    if (excludeId) {
      where.id = { [Op.ne]: excludeId };
    }

    return this.model.findAll({ where });
  }
}

export default new TaskLogRepository();