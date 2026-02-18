import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import * as tasksController from "../controllers/tasks.controller";

export const tasksRoutes = Router();

tasksRoutes.use(authMiddleware);

tasksRoutes.get("/", tasksController.list);
tasksRoutes.post("/", tasksController.create);
tasksRoutes.put("/:id", tasksController.updateDone);
tasksRoutes.delete("/:id", tasksController.remove);
