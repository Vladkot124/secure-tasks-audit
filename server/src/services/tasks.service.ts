import { Task } from "../models/Task";
import { appendAuditEvent } from "./audit.service";

export async function listTasks(userId: string) {
    return Task.find({ userId }).sort({ createdAt: -1 }).lean();
}

export async function createTask(userId: string, title: string) {
    const task = await Task.create({ userId, title, done: false });

    await appendAuditEvent({
        userId,
        action: "TASK_CREATE",
        entity: "Task",
        entityId: String(task._id),
        payload: { title, done: false }
    });

    return task.toObject();
}

export async function toggleDone(userId: string, taskId: string, done: boolean) {
    const task = await Task.findOne({ _id: taskId, userId });
    if (!task) return { error: { status: 404, message: "task not found" } };

    task.done = done;
    await task.save();

    await appendAuditEvent({
        userId,
        action: "TASK_UPDATE",
        entity: "Task",
        entityId: String(task._id),
        payload: { done }
    });

    return { task: task.toObject() };
}

export async function deleteTask(userId: string, taskId: string) {
    const task = await Task.findOne({ _id: taskId, userId });
    if (!task) return { error: { status: 404, message: "task not found" } };

    await Task.deleteOne({ _id: taskId, userId });

    await appendAuditEvent({
        userId,
        action: "TASK_DELETE",
        entity: "Task",
        entityId: String(task._id),
        payload: { title: task.title }
    });

    return { ok: true };
}
