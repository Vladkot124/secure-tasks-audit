import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import * as auditService from "../services/audit.service";

export async function verify(_req: Request, res: Response, next: NextFunction) {
    try {
        const result = await auditService.verifyAuditChain();
        res.json(result);
    } catch (e) {
        next(e);
    }
}

const listSchema = z.object({
    limit: z.coerce.number().min(1).max(200).default(50)
});

export async function list(req: Request, res: Response, next: NextFunction) {
    try {
        const { limit } = listSchema.parse(req.query);
        const rows = await auditService.listAuditEvents(limit);
        res.json(rows);
    } catch (e) {
        next(e);
    }
}
