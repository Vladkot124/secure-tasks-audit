import { useEffect, useState } from "react";
import { api } from "../api";

type AuditEvent = { _id?: string; type?: string; action?: string; message?: string; createdAt?: string };

export default function Audit() {
    const [items, setItems] = useState<AuditEvent[]>([]);
    const [err, setErr] = useState<string | null>(null);

    useEffect(() => {
        api<AuditEvent[]>("/audit")
            .then(setItems)
            .catch(e => setErr(String(e.message || e)));
    }, []);

    return (
        <div style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
            <h2>Audit</h2>
            {err && <div style={{ marginBottom: 12, color: "crimson" }}>{err}</div>}
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {items.map((e, idx) => (
                    <li key={(e._id ?? idx) as any} style={{ padding: "10px 0", borderBottom: "1px solid #eee" }}>
                        <div><b>{e.type ?? e.action ?? "event"}</b></div>
                        <div>{e.message ?? ""}</div>
                        <div style={{ opacity: 0.7, fontSize: 12 }}>{e.createdAt ?? ""}</div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
