import { Request, Response, NextFunction } from "express";

export function errorMiddleware(err: any, _req: Request, res: Response, _next: NextFunction) {
    const status = typeof err?.status === "number" ? err.status : 500;
    const message = err?.message ? String(err.message) : "server error";
    res.status(status).json({ error: message });
}
