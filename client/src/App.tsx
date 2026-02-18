import { useState } from "react";
import Tasks from "./pages/Tasks";
import Audit from "./pages/Audit";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { setToken, getToken } from "./auth";

type Page = "tasks" | "audit" | "login" | "register";

export default function App() {
    const [page, setPage] = useState<Page>("tasks");
    const authed = !!getToken();

    return (
        <div>
            <div style={{ display: "flex", gap: 10, padding: 16, borderBottom: "1px solid #eee", alignItems: "center" }}>
                <h1 style={{ margin: 0, fontSize: 28, flex: 1 }}>Secure Tasks Audit</h1>

                <button onClick={() => setPage("tasks")}>Tasks</button>
                <button onClick={() => setPage("audit")}>Audit</button>
                <button onClick={() => setPage("register")}>Register</button>
                <button onClick={() => setPage("login")}>Login</button>

                <button
                    onClick={() => {
                        setToken(null);
                        setPage("login");
                    }}
                    disabled={!authed}
                >
                    Logout
                </button>
            </div>

            {page === "tasks" && <Tasks />}
            {page === "audit" && <Audit />}
            {page === "login" && <Login />}
            {page === "register" && <Register />}
        </div>
    );
}
