import expess from "express";
import cors from "cors";

import healthRoutes from "./modules/health/health.routes.js";

const app = expess();

app.use(
  cors({
    origin: "http://localhost:3000",
  }),
);

app.use(expess.json());

app.use("/health", healthRoutes);

export default app;
