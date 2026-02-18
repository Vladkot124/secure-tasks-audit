import { Response, NextFunction } from "express";
import { z } from "zod";
import { AuthRequest } from "../middleware/auth.middleware";
import * as tasksService from "../services/tasks.service";

const createSchema = z.object({
    title: z.string().trim().min(1).max(120)
});

export async function list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
        const userId = req.userId!;
        const tasks = await tasksService.listTasks(userId);
        res.json(tasks);
    } catch (e) {
        next(e);
    }
}

export async function create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
        const userId = req.userId!;
        const data = createSchema.parse(req.body);
        const task = await tasksService.createTask(userId, data.title);
        res.status(201).json(task);
    } catch (e) {
        next(e);
    }
}

const toggleSchema = z.object({
    done: z.boolean()
});

export async function updateDone(req: AuthRequest, res: Response, next: NextFunction) {
    try {
        const userId = req.userId!;
        const taskId = String(req.params.id);
        const data = toggleSchema.parse(req.body);

        const result = await tasksService.toggleDone(userId, taskId, data.done);
        if ("error" in result) return res.status(result.error.status).json({ error: result.error.message });

        res.json(result.task);
    } catch (e) {
        next(e);
    }
}

export async function remove(req: AuthRequest, res: Response, next: NextFunction) {
    try {
        const userId = req.userId!;
        const taskId = String(req.params.id);

        const result = await tasksService.deleteTask(userId, taskId);
        if ("error" in result) return res.status(result.error.status).json({ error: result.error.message });

        res.json({ ok: true });
    } catch (e) {
        next(e);
    }
}
