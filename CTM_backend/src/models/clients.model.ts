import {
  Table,
  Column,
  Model,
  DataType,
  CreatedAt,
  UpdatedAt,
  HasMany,
} from "sequelize-typescript";

import { Scope } from "../models/Scope/scope.model";
import  { Task } from "./tasks.model";

@Table({
  tableName: "clients",
  underscored: true,
  paranoid: true,
})
export class Client extends Model {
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
  })
  declare contactPerson: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare email: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  declare contactPhone: string | null;

  @Column({
    type: DataType.STRING, // stores image URL or file path
    allowNull: true,
  })
  declare logo: string;

  @HasMany(() => Scope)
  declare scopes: Scope[];
 
@HasMany(() => Task)
  declare tasks: Task[];

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;
}