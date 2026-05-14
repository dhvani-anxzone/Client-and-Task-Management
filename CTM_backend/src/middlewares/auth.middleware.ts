import {
  Response,
  NextFunction,
} from "express";

import jwt from "jsonwebtoken";
import { Request as AppRequest, UserContext } from "../core/types/auth.types";
import { AppError } from "../core/error/AppError";

export const authMiddleware = (
  req: AppRequest,
  res: Response,
  next: NextFunction) => {
  try {

    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      throw new AppError("Invalid Authorization header", 401);
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        throw new AppError('Authentication required', 401);
    }

    const decoded = jwt.verify(
      token,
       process.env.JWT_SECRET!
    )  as UserContext;

    req.user = {
        id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };
    

    next();

  } catch (error: any) {
     if (error instanceof jwt.TokenExpiredError) {
            return next(new AppError('Token expired', 401));
        }
        if (error instanceof jwt.JsonWebTokenError) {
            return next(new AppError('Invalid token', 401));
        }
    return next(error);
  }
};