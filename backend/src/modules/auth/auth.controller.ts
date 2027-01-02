import type { Request, Response } from "express";
import type { RegisterInput, LoginInput } from "./auth.types.js";
import { authService } from "./auth.service.js";
import { AppError } from "../../shared/errors/app-error.js";

export const register = async (
  req: Request<{}, {}, RegisterInput>,
  res: Response,
): Promise<void> => {
  const user = await authService.register(req.body);

  res.status(201).json({
    success: true,
    message: "Account created successfully",
    data: user,
  });
};

export const login = async (
  req: Request<{}, {}, LoginInput>,
  res: Response,
): Promise<void> => {
  const result = await authService.login(req.body);

  res.setHeader("Cache-Control", "no-store");

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: result,
  });
};

export const getMe = async (req: Request, res: Response): Promise<void> => {
  if (!req.userId) {
    throw new AppError("Authentication required", 401);
  }

  const user = await authService.getMe(req.userId);

  res.setHeader("Cache-Control", "no-store");

  res.status(200).json({
    success: true,
    data: user,
  });
};
