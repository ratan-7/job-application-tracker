import type { Request, Response, NextFunction } from "express";

import { AppError } from "../errors/app-error.js";

export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next(new AppError(`Route ${req.method} ${req.path} not found`, 404));
};
