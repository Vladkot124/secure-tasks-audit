import { Router } from "express";
import * as auditController from "../controllers/audit.controller";

export const auditRoutes = Router();

auditRoutes.get("/verify", auditController.verify);
auditRoutes.get("/", auditController.list);
