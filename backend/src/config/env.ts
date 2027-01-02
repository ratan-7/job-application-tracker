import { error } from "console";
import dotenv from "dotenv";

dotenv.config();

const port = Number(process.env.PORT ?? 5000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("Invalid PORT configuration");
}

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}

const jwtAccessSecret = process.env.JWT_ACCESS_SECRET;

if (!jwtAccessSecret || !/^[a-fA-F0-9]{64}$/.test(jwtAccessSecret)) {
  throw new Error("JWT_ACCESS_SECRET must be a 64-character hex string");
}

export const env = {
  PORT: port,
  NODE_ENV: process.env.NODE_ENV ?? "development",
  DATABASE_URL: databaseUrl,
  JWT_ACCESS_SECRET: jwtAccessSecret,
};
