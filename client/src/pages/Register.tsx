import { useState } from "react";
import { api } from "../api";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState<string | null>(null);

    async function submit() {
        setMsg(null);
        await api("/auth/register", {
            method: "POST",
            body: JSON.stringify({ email, password }),
        });
        setMsg("Registered. Now login.");
    }

    return (
        <div style={{ maxWidth: 520, margin: "40px auto", padding: 16 }}>
            <h2>Register</h2>
            <div style={{ display: "grid", gap: 10 }}>
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" style={{ padding: 10 }} />
                <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" type="password" style={{ padding: 10 }} />
                <button onClick={() => submit().catch(e => setMsg(String(e.message || e)))}>Create account</button>
                {msg && <div>{msg}</div>}
            </div>
        </div>
    );
}
