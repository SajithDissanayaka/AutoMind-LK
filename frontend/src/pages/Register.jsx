import { useState } from "react";
import { registerUser } from "../services/authService";
import "./Register.css";

function Register({ onLogin}) {

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    const handleChange = (event) => {

        const { name, value } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    };


    const handleSubmit = async (event) => {

        event.preventDefault();

        setError("");
        setSuccess("");

        if (!form.fullName.trim() || !form.email.trim()) {
            setError("Please complete all required fields.");
            return;
        }

        if (form.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {

            const data = await registerUser(form);

            setSuccess(
                data.session
                    ? "You are now signed in."
                    : "Please check your email for a confirmation link."
            );

            setForm({
                fullName: "",
                email: "",
                password: "",
                confirmPassword: ""
            });

        } catch (err) {

            setError(
                err.message || "Registration failed."
            );

        } finally {

            setLoading(false);

        }
    };


    return (
        <div className="register-page">

            <div className="register-card">

                <h1>AutoMind LK</h1>

                <h2>Create your account</h2>

                <p className="subtitle">
                    Your intelligent automotive platform
                </p>

                <form onSubmit={handleSubmit}>

                    <label htmlFor="fullName">Full Name</label>

                    <input
                        id="fullName"
                        type="text"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        maxLength={150}
                        autoComplete="name"
                        required
                    />

                    <label htmlFor="email">Email Address</label>

                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Create a password"
                        autoComplete="new-password"
                        minLength={8}
                        required
                    />

                    <label htmlFor="confirmPassword">
                        Confirm Password
                    </label>

                    <input
                        id="confirmPassword"
                        type="password"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm your password"
                        autoComplete="new-password"
                        required
                    />

                    {error && (
                        <div className="error-message" role="alert">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="success-message" role="status">
                            {success}
                        </div>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Creating account..."
                            : "Create Account"}
                    </button>

                </form>

                <p style={{ textAlign: "center" }}>
                        Already have an account?
                    </p>

                    <button
                        type="button"
                        onClick={onLogin}
                        style={{ width: "100%" }}
                    >
                        Sign In
                    </button>                   

            </div>

        </div>
    );
}

export default Register;