import "dotenv/config";

function must(name: string): string {
    const v = process.env[name];
    if (!v) throw new Error(`Missing env ${name}`);
    return v;
}

export const env = {
    PORT: Number(process.env.PORT || 3000),
    MONGO_URL: must("MONGO_URL"),
    JWT_SECRET: must("JWT_SECRET"),
    CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || "http://localhost:5173"
};
