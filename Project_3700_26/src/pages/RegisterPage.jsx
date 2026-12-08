import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const AUTH_URL = import.meta.env.VITE_AUTH_URL;

function RegisterPage() {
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
            const response = await fetch(`${AUTH_URL}/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userName, password }),
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(data.error || "Registration failed.");
            }

            navigate("/login", { replace: true });
        } catch (requestError) {
            setError(
                requestError.message ||
                "Unable to reach the authentication server."
            );
        } finally {
            setIsPending(false);
        }
    }

    return (
        <main className="container py-5" style={{ maxWidth: 480 }}>
            <h1 className="mb-4">Create an account</h1>

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label" htmlFor="register-username">
                        Username
                    </label>
                    <input
                        id="register-username"
                        className="form-control"
                        type="text"
                        autoComplete="username"
                        maxLength={50}
                        value={userName}
                        onChange={(event) => setUserName(event.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label" htmlFor="register-password">
                        Password
                    </label>
                    <input
                        id="register-password"
                        className="form-control"
                        type="password"
                        autoComplete="new-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </div>

                <button
                    className="btn btn-primary w-100"
                    type="submit"
                    disabled={isPending}
                >
                    {isPending ? "Creating account…" : "Register"}
                </button>
            </form>

            <p className="mt-3 mb-0">
                Already have an account? <Link to="/login">Log in</Link>
            </p>
        </main>
    );
}

export default RegisterPage;