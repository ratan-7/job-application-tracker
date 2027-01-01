import { Prisma } from "../../generated/prisma/client.js";
import { userRepository } from "../users/user.repository.js";
import { hashPassword } from "../../shared/utils/password.js";
import { AppError } from "../../shared/errors/app-error.js";
import type { RegisterInput } from "./auth.types.js";

export const authService = {
  async register(input: RegisterInput) {
    const existingUser = await userRepository.findByEmail(input.email);

    if (existingUser) {
      throw new AppError("Email already registered", 409);
    }

    const passwordHash = await hashPassword(input.password);

    try {
      return await userRepository.create({
        name: input.name,
        email: input.email,
        passwordHash,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new AppError("Email already registered", 409);
      }

      throw error;
    }
  },
};
