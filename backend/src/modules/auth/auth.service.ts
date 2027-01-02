import { Prisma } from "../../generated/prisma/client.js";
import { userRepository } from "../users/user.repository.js";
import {
  hashPassword,
  verifyPassword,
  DUMMY_PASSWORD_HASH,
} from "../../shared/utils/password.js";
import { AppError } from "../../shared/errors/app-error.js";
import type { RegisterInput, LoginInput } from "./auth.types.js";
import { generateAccessToken } from "../../shared/utils/jwt.js";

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

  async login(input: LoginInput) {
    const user = await userRepository.findByEmail(input.email);

    const passwordHash = user?.passwordHash ?? DUMMY_PASSWORD_HASH;

    const isPasswordValid = await verifyPassword(input.password, passwordHash);

    if (!user || !user.passwordHash || !isPasswordValid || !user.isActive) {
      throw new AppError("Invalid email or password", 401);
    }

    const accessToken = generateAccessToken(user.id);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        isActive: user.isActive,
        createdAt: user.createdAt,
      },
      accessToken,
    };
  },

  async getMe(userId: string) {
    const user = await userRepository.findById(userId);

    if (!user || !user.isActive) {
      throw new AppError("Account unavailable", 401);
    }

    return user;
  },
};
