import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./utils/env";
import { errorMiddleware } from "./middleware/error.middleware";
import { authRoutes } from "./routes/auth.routes";
import { tasksRoutes } from "./routes/tasks.routes";
import { auditRoutes } from "./routes/audit.routes";

export const app = express();

app.use(express.json());
app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
app.use(helmet());
app.use(morgan("dev"));

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/auth", authRoutes);
app.use("/tasks", tasksRoutes);
app.use("/audit", auditRoutes);

app.use(errorMiddleware);
