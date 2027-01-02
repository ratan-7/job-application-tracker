import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../../config/env.js";

export const generateAccessToken = (userId: string): string => {
  return jwt.sign({}, env.JWT_ACCESS_SECRET, {
    algorithm: "HS256",
    subject: userId,
    expiresIn: "15m",
    issuer: "job-application-tracker",
    audience: "job-application-tracker-api",
  });
};

const accessTokenPayloadSchema = z.object({
  sub: z.uuid(),
  iat: z.number().int(),
  exp: z.number().int(),
});

export const verifyAccessToken = (token: string): string => {
  const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET, {
    algorithms: ["HS256"],
    issuer: "job-application-tracker",
    audience: "job-application-tracker-api",
  });

  const payload = accessTokenPayloadSchema.parse(decoded);

  return payload.sub;
};
