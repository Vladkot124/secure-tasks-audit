import { useEffect, useState } from "react";
import { api } from "../api";
import { getToken } from "../auth";

type Task = { _id?: string; id?: number; title: string; done: boolean };

export default function Tasks() {
    const [items, setItems] = useState<Task[]>([]);
    const [title, setTitle] = useState("");
    const [err, setErr] = useState<string | null>(null);

    async function load() {
        setErr(null);
        const data = await api<Task[]>("/tasks");
        setItems(data);
    }

    async function add() {
        setErr(null);
        await api<Task>("/tasks", { method: "POST", body: JSON.stringify({ title }) });
        setTitle("");
        await load();
    }

    async function toggle(task: Task) {
        setErr(null);
        const id = task._id ?? task.id;
        if (!id) return;
        await api<Task>(`/tasks/${id}`, { method: "PUT", body: JSON.stringify({ done: !task.done }) });
        await load();
    }

    async function remove(task: Task) {
        setErr(null);
        const id = task._id ?? task.id;
        if (!id) return;
        await api<{ ok: boolean }>(`/tasks/${id}`, { method: "DELETE" });
        await load();
    }

    useEffect(() => {
        load().catch(e => setErr(String(e.message || e)));
    }, []);

    return (
        <div style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
            <h2>Tasks</h2>

            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="New task title"
                    style={{ flex: 1, padding: 10 }}
                />
                <button onClick={() => add().catch(e => setErr(String(e.message || e)))} disabled={!getToken()}>
                    Add
                </button>
            </div>

            {!getToken() && <div style={{ marginBottom: 12 }}>Login first to create/update tasks.</div>}
            {err && <div style={{ marginBottom: 12, color: "crimson" }}>{err}</div>}

            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {items.map((t, idx) => (
                    <li key={(t._id ?? t.id ?? idx) as any} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 0", borderBottom: "1px solid #eee" }}>
                        <input type="checkbox" checked={t.done} onChange={() => toggle(t).catch(e => setErr(String(e.message || e)))} disabled={!getToken()} />
                        <div style={{ flex: 1, textDecoration: t.done ? "line-through" : "none" }}>{t.title}</div>
                        <button onClick={() => remove(t).catch(e => setErr(String(e.message || e)))} disabled={!getToken()}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
