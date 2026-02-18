import { authHeader } from "./auth";

const BASE = "http://localhost:3000";

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
    const headers: Record<string, string> = {
        ...(options.headers as Record<string, string> | undefined),
        ...authHeader(),
    };

    if (options.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";

    const res = await fetch(`${BASE}${path}`, { ...options, headers, credentials: "include" });

    const text = await res.text();
    let data: any = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }

    if (!res.ok) {
        const msg = data?.error || data?.message || text || `HTTP ${res.status}`;
        throw new Error(msg);
    }

    return data as T;
}
