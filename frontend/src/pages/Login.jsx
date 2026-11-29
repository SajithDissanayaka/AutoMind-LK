import { useState } from "react";
import { loginUser } from "../services/authService";
import "./Register.css";


function Login({ onRegister }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    const handleSubmit = async (event) => {

        event.preventDefault();
        setError("");
        setLoading(true);

        try {

            await loginUser(email, password);

        } catch (err) {

            setError(
                err.message || "Login failed."
            );

        } finally {

            setLoading(false);

        }
    };


    return (
        <div className="register-page">

            <div className="register-card">

                <h1>AutoMind LK</h1>

                <h2>Welcome Back</h2>

                <p className="subtitle">
                    Sign in to your account
                </p>


                <form onSubmit={handleSubmit}>

                    <label htmlFor="email">
                        Email Address
                    </label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        placeholder="Enter your email"
                        autoComplete="email"
                        required
                    />


                    <label htmlFor="password">
                        Password
                    </label>

                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                    />


                    {error && (
                        <div
                            className="error-message"
                            role="alert"
                        >
                            {error}
                        </div>
                    )}


                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Signing in..."
                            : "Sign In"}
                    </button>

                </form>


                <p style={{ textAlign: "center" }}>
                    Don't have an account?
                </p>

                <button
                    type="button"
                    onClick={onRegister}
                    style={{ width: "100%" }}
                >
                    Create Account
                </button>

            </div>

        </div>
    );
}

export default Login;