import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  HasMany,
} from "sequelize-typescript";

import { Client } from "../clients.model"
import { ScopeItem } from "./scopeitems.model";

@Table({
  tableName: "scopes",
  underscored: true,
  indexes: [
    {
      unique: true,
      fields: ["client_id", "month"],
      name: "scopes_client_id_month_unique",
    },
  ],
})
export class Scope extends Model {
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
  })
  declare clientId: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare month: string;

  @BelongsTo(() => Client)
  declare client: Client;

  @HasMany(() => ScopeItem)
  declare items: ScopeItem[];
}