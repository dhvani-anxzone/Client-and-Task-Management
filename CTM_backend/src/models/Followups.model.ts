import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
} from "sequelize-typescript";

import { Task } from "./tasks.model";

@Table({
  tableName: "follow_up_records",
  underscored: true,
  paranoid: true,
  indexes: [
    {
      fields: ["taskId"],
      name: "follow_up_records_task_id_idx",
    },
    {
      fields: ["resolved_at"],
      name: "follow_up_records_resolved_at_idx",
    },
  ],
})
export class FollowUp extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @ForeignKey(() => Task)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: "taskId",
  })
  declare taskId: string;

  @BelongsTo(() => Task)
  declare task: Task;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    field: "triggered_at",
  })
  declare triggeredAt: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
    field: "resolved_at",
  })
  declare resolvedAt: Date | null;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;
}