import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/authService";

function AdminDashboard() {

    const { profile } = useAuth();
    const [error, setError] = useState("");

    const handleLogout = async () => {
        try {
            await logoutUser();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <main style={{ padding: "40px" }}>

            <h1>AutoMind LK — Admin Dashboard</h1>

            <h2>Welcome, {profile?.full_name}</h2>

            <p>Role: {profile?.role}</p>

            <h3>Administration Modules</h3>

            <ul>
                <li>User Management</li>
                <li>Mechanic Management</li>
                <li>Inspection Assignments</li>
                <li>Marketplace Moderation</li>
                <li>System Monitoring</li>
            </ul>

            {error && <p role="alert">{error}</p>}

            <button onClick={handleLogout}>
                Logout
            </button>

        </main>
    );
}

export default AdminDashboard;