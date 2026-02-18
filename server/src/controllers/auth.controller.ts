import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import * as authService from "../services/auth.service";

const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6).max(72)
});

export async function register(req: Request, res: Response, next: NextFunction) {
    try {
        const data = registerSchema.parse(req.body);
        const result = await authService.register(data.email, data.password);
        if ("error" in result) return res.status(result.error.status).json({ error: result.error.message });
        res.json({ token: result.token });
    } catch (e) {
        next(e);
    }
}

const loginSchema = registerSchema;

export async function login(req: Request, res: Response, next: NextFunction) {
    try {
        const data = loginSchema.parse(req.body);
        const result = await authService.login(data.email, data.password);
        if ("error" in result) return res.status(result.error.status).json({ error: result.error.message });
        res.json({ token: result.token });
    } catch (e) {
        next(e);
    }
}
