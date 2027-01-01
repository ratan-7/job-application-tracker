import type { Request, Response, NextFunction } from "express";

import { z } from "zod";
import { AppError } from "../errors/app-error.js";

export const validate = (schema: z.ZodType) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues
        .map((issue) => {
          return `${issue.path.join(".")}: ${issue.message}`;
        })
        .join("; ");

      next(new AppError(message, 400));
      return;
    }

    req.body = result.data;

    next();
  };
};
