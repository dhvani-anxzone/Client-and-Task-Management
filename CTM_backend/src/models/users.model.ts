import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  UpdatedAt,
  HasMany
} from "sequelize-typescript";

import { Task } from "./tasks.model"

@Table({
    tableName: "users",
    underscored: true,
    paranoid: true,
})
export class User extends Model {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    declare id: string;
    @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare name: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  declare email: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare password: string;
  @Column({
    type: DataType.ENUM(
      "ADMIN",
      "MANAGER",
      "DESIGNER"
    ),
    defaultValue: "DESIGNER",
  })
  declare role:
    | "ADMIN"
    | "MANAGER"
    | "DESIGNER";

@HasMany(() => Task, {
  foreignKey: "assignedTo",
  as: "assignedTasks",
})
declare assignedTasks: Task[];

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;
}