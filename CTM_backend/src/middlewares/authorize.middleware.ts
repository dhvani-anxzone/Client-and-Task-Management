import { Request, Response, NextFunction } from "express";
import { ROLE_PERMISSIONS } from "../constants/role.permission";
import { Permission } from "../constants/permissions";
import { Request as AppRequest } from "../core/types/auth.types";
import { AppError } from "../core/error/AppError";

export const authorize = (...requiredPermissions: Permission[]) => {
  return (req: AppRequest, res: Response, next: NextFunction) => {
 try {
      if (!req.user) {
        throw new AppError("Unauthorized", 401);
      }

      const userPermissions = ROLE_PERMISSIONS[req.user.role] ?? [];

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