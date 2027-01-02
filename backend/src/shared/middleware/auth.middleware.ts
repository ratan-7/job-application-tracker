import type { Request, Response, NextFunction } from "express";

import { AppError } from "../errors/app-error.js";
import { verifyAccessToken } from "../utils/jwt.js";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const authorization = req.headers.authorization;

  if (!authorization) {
    next(new AppError("Authentication required", 401));
    return;
  }

  const [scheme, token, ...extra] = authorization.trim().split(/\s+/);

  if (scheme?.toLowerCase() !== "bearer" || !token || extra.length > 0) {
    next(new AppError("Invalid authorization header", 401));
    return;
  }

  try {
    req.userId = verifyAccessToken(token);
  } catch {
    next(new AppError("Invalid or expired access token", 401));
    return;
  }

  next();
};
