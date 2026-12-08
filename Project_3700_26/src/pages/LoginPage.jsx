import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AUTH_URL = import.meta.env.VITE_AUTH_URL;

function LoginPage() {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isPending, setIsPending] = useState(false);
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (!AUTH_URL) {
            setError("VITE_AUTH_URL is not configured.");
            return;
        }

        setIsPending(true);

        try {
            const response = await fetch(`${AUTH_URL}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userName, password }),
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(data.error || "Login failed. Check your username and password.");
            }

            if (!data.accessToken) {
                throw new Error("The server did not return an access token.");
            }

            localStorage.setItem("accessToken", data.accessToken);
            navigate("/", { replace: true });
        } catch (requestError) {
            setError(requestError.message || "Unable to reach the authentication server.");
        } finally {
            setIsPending(false);
        }
    }

    return (
        <main className="container py-5" style={{ maxWidth: 480 }}>
            <h1 className="mb-4">Log in</h1>

            {error && <div className="alert alert-danger" role="alert">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label" htmlFor="login-username">Username</label>
                    <input
                        id="login-username"
                        className="form-control"
                        type="text"
                        autoComplete="username"
                        value={userName}
                        onChange={(event) => setUserName(event.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label" htmlFor="login-password">Password</label>
                    <input
                        id="login-password"
                        className="form-control"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </div>

                <button className="btn btn-primary w-100" type="submit" disabled={isPending}>
                    {isPending ? "Logging in…" : "Log in"}
                </button>
            </form>

        </main>
    );
}

export default LoginPage;
