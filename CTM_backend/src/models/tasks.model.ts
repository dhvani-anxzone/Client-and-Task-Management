import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
  HasMany,
} from "sequelize-typescript";

import { Client } from "./clients.model"
import { ScopeItem } from "./Scope/scopeitems.model";
import { User } from "./users.model";
import { FollowUp } from "./Followups.model";

@Table({
  tableName: "tasks",
  underscored: true,
  paranoid: true,
  indexes: [
    {
      fields: ["status"],
      name: "tasks_status_idx",
    },
    {
      fields: ["assigned_to"],
      name: "tasks_assigned_to_idx",
    },
    {
      fields: ["review_sent_at"],
      name: "tasks_review_sent_at_idx",
    },
  ],
})
export class Task extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @ForeignKey(() => Client)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: "client_id",
  })
  declare clientId: string;


  @ForeignKey(() => ScopeItem)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    field: "scope_item_id",
  })
  declare scopeItemId: string;


//  TASK DETAILS
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  declare title: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare description: string;

  @Column({
    type: DataType.ENUM(
      "TODO",
      "IN_PROGRESS",
      "REVIEW",
      "COMPLETED",
      "CANCELLED"
    ),
    defaultValue: "TODO",
  })
  declare status:
    | "TODO"
    | "IN_PROGRESS"
    | "REVIEW"
    | "COMPLETED"
    | "CANCELLED";

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: true,
    field: "assigned_to",
  })
  declare assignedTo: string | null;


  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  declare deadline: Date | null;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  declare estimatedMinutes: number | null;

  @Column({
    type: DataType.ENUM(
      "DESIGN",
      "DEVELOPMENT",
      "R_AND_D",
      "QA",
      "CONTENT",
      "MANAGEMENT"
    ),
    allowNull: false,
    defaultValue: "DESIGN",
  })
  declare type:
    | "DESIGN"
    | "DEVELOPMENT"
    | "R_AND_D"
    | "QA"
    | "CONTENT"
    | "MANAGEMENT";

  @Column({
    type: DataType.DATE,
    allowNull: true,
    field: "review_sent_at",
  })
  declare reviewSentAt: Date | null;

 @BelongsTo(() => User, {
  foreignKey: "assignedTo",
  as: "assignee",
})
declare assignee: User;
  
  @BelongsTo(() => ScopeItem)
  declare scopeItem: ScopeItem;

  @BelongsTo(() => Client)
  declare client: Client;
  
  @HasMany(() => FollowUp)
  declare followUps: FollowUp[];

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;


  

}