import { Request, Response, NextFunction } from "express";
import { Permission } from "../constants/permissions";
import { Request as AppRequest } from "../core/types/auth.types";
import { AppError } from "../core/error/AppError";
import { Role } from "../models/role.model";

export const authorize = (...requiredPermissions: Permission[]) => {
  return async (req: AppRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw new AppError("Unauthorized", 401);
      }

      const roleRecord = await Role.findOne({ where: { name: req.user.role } });
      const userPermissions = roleRecord ? roleRecord.permissions : [];

      const hasAll = requiredPermissions.every((p) =>
        userPermissions.includes(p)
      );

      if (!hasAll) {
        throw new AppError("Forbidden", 403);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};