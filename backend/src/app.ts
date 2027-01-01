import express from "express";
import cors from "cors";

import healthRoutes from "./modules/health/health.routes.js";

import { notFoundHandler } from "./shared/middleware/not-found.middleware.js";
import { errorHandler } from "./shared/middleware/error.middleware.js";
import authRoutes from "./modules/auth/auth.routes.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
  }),
);

app.use(express.json());

app.use("/health", healthRoutes);
app.use("/api/v1/auth", authRoutes);
app.use(notFoundHandler);

app.use(errorHandler);

export default app;
