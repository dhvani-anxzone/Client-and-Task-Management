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
import { User } from "./users.model";

@Table({
  tableName: "task_time_logs",
  underscored: true,
  paranoid: false,
  indexes: [
    {
      fields: ["task_id"],
      name: "task_time_logs_task_id_idx",
    },
    {
      fields: ["start_time"],
      name: "task_time_logs_start_time_idx",
    },
  ],
})
export class TaskLog extends Model {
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
    field: "task_id",
  })
  declare taskId: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: "user_id",
  })
  declare userId: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare description: string | null;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    field: "start_time",
  })
  declare startTime: Date;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    field: "end_time",
  })
  declare endTime: Date;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  declare duration: number;

  @BelongsTo(() => Task)
  declare task: Task;

  @BelongsTo(() => User)
  declare user: User;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;
}