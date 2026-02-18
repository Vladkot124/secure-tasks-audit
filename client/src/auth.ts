const KEY = "access_token";

export function setToken(token: string | null) {
    if (token) localStorage.setItem(KEY, token);
    else localStorage.removeItem(KEY);
}

export function getToken(): string | null {
    return localStorage.getItem(KEY);
}

export function authHeader(): Record<string, string> {
    const t = getToken();
    if (!t) return {};
    return { Authorization: `Bearer ${t}` };
}
