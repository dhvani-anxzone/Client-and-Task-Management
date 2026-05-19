import {
  Table,
  Column,
  Model,
  DataType,
  HasMany,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";

import { Scope } from "./scope.model";
import { Task } from "../tasks.model"

@Table({
  tableName: "scope_items",
  underscored: true,
})
export class ScopeItem extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @ForeignKey(() => Scope)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare scopeId: string;

@Column({
  type: DataType.JSONB,
  allowNull: false,
})
declare service: {
  name: string;
  platform?: string;
  type?: string;
};

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare quantity: number;
  
  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  })
  declare isRepeat: boolean;

  @Column({
    type: DataType.ENUM("Draft", "In Progress", "Pending Review", "Approved"),
    allowNull: false,
    defaultValue: "Draft",
  })
  declare status: "Draft" | "In Progress" | "Pending Review" | "Approved";

  @BelongsTo(() => Scope)
  declare scope: Scope;
    @HasMany(() => Task)
  declare tasks: Task[];
}