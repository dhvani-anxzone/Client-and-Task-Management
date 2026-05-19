import { Sequelize } from "sequelize-typescript";

import { User } from "../models/users.model";
import { Client } from "../models/clients.model";
import { Scope } from "../models/Scope/scope.model";
import { ScopeItem } from "../models/Scope/scopeitems.model";
import { ActivityLog } from "../models/activitylog.model";
import { Task } from "../models/tasks.model";
import { FollowUp } from"../models/Followups.model";
import { TaskLog } from "../models/tasklog.model";
import { Role } from "../models/role.model";
import { config } from './env';

const sequelize = new Sequelize({
    dialect: 'postgres',
    host: config.DB_HOST,
    port: parseInt(config.DB_PORT, 10),
    username: config.DB_USER,
    password: config.DB_PASSWORD,
    database: config.DB_NAME,
    logging: false,
     models: [
       User,
       Client,
       Scope,
       ScopeItem,
       Task,
       ActivityLog,
       FollowUp,
       TaskLog,
       Role,
     ],
    pool: {
        max: process.env.NODE_ENV === 'production' ? 10 : 5,
        min: 0, // Changed min to 0 to allow pool to fully empty if needed
        acquire: 30000,
        idle: 30000, // Increase idle timeout to 30s
        evict: 10000 
    },
});

export default sequelize;
