import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  CreatedAt,
} from "sequelize-typescript";

import { User } from "./users.model";
import { Task } from "./tasks.model";

export enum ActivityAction {
  TASK_CREATED       = "TASK_CREATED",
  TASK_ASSIGNED      = "TASK_ASSIGNED",
  TASK_BULK_ASSIGNED = "TASK_BULK_ASSIGNED",
  TASK_REASSIGNED    = "TASK_REASSIGNED",
  STATUS_CHANGED     = "STATUS_CHANGED",
  TASK_COMPLETED     = "TASK_COMPLETED",
  AUTO_DISTRIBUTED   = "AUTO_DISTRIBUTED",
  FOLLOWUP_TRIGGERED = "FOLLOWUP_TRIGGERED",
  FOLLOWUP_RESOLVED  = "FOLLOWUP_RESOLVED",
  SCOPE_CREATED      = "SCOPE_CREATED",
  TASK_GENERATED     = "TASK_GENERATED",
  CLIENT_CREATED     = "CLIENT_CREATED",
  ESTIMATE_CHANGED   = "ESTIMATE_CHANGED",
}


@Table({
  tableName: "activity_logs",
  underscored: true,
  updatedAt: false,   
  paranoid: false,   
})
export class ActivityLog extends Model {

  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: true,
    field: "user_id",
  })
  declare userId: string | null;

  @ForeignKey(() => Task)
  @Column({
    type: DataType.UUID,
    allowNull: true,
    field: "task_id",
  })
  declare taskId: string | null;

  @Column({
    type: DataType.ENUM(...Object.values(ActivityAction)),
    allowNull: false,
  })
  declare action: ActivityAction;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  declare description: string;

  @Column({
    type: DataType.JSONB,   
    allowNull: true,
    defaultValue: {},
  })
  declare metadata: Record<string, any> | null;

  @BelongsTo(() => User, {
    foreignKey: "userId",
    as: "performer",
  })
  declare performer: User;

  @BelongsTo(() => Task, {
    foreignKey: "taskId",
    as: "task",
  })
  declare task: Task;

  @CreatedAt
  declare createdAt: Date;
}