import type { Request, Response } from "express";
import type { RegisterInput } from "./auth.types.js";
import { authService } from "./auth.service.js";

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
