import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User";
import { env } from "../utils/env";
import { appendAuditEvent } from "./audit.service";

export async function register(email: string, password: string) {
    const exists = await User.findOne({ email }).lean();
    if (exists) return { error: { status: 409, message: "email already exists" } };

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, passwordHash });

    await appendAuditEvent({
        userId: String(user._id),
        action: "USER_REGISTER",
        entity: "User",
        entityId: String(user._id),
        payload: { email }
    });

    const token = jwt.sign({ userId: String(user._id) }, env.JWT_SECRET, { expiresIn: "7d" });
    return { token };
}

export async function login(email: string, password: string) {
    const user = await User.findOne({ email });
    if (!user) return { error: { status: 401, message: "invalid credentials" } };

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return { error: { status: 401, message: "invalid credentials" } };

    await appendAuditEvent({
        userId: String(user._id),
        action: "USER_LOGIN",
        entity: "User",
        entityId: String(user._id),
        payload: { email }
    });

    const token = jwt.sign({ userId: String(user._id) }, env.JWT_SECRET, { expiresIn: "7d" });
    return { token };
}
