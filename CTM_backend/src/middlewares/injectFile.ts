import { Request, Response, NextFunction } from "express";

export const injectFileToBody = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  if (req.file) {
    req.body.file = {
      mimetype: req.file.mimetype,
      size: req.file.size,
      path: req.file.path, 
      originalname: req.file.originalname,
    };
  }

  next();
};