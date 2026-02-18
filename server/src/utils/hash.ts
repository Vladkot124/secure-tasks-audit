import crypto from "crypto";

function stableStringify(value: any): string {
    if (value === null || value === undefined) return String(value);
    if (typeof value !== "object") return JSON.stringify(value);
    if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
    const keys = Object.keys(value).sort();
    const body = keys.map((k) => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(",");
    return `{${body}}`;
}

export function sha256(input: string): string {
    return crypto.createHash("sha256").update(input).digest("hex");
}

export function canonicalJson(value: any): string {
    return stableStringify(value);
}
