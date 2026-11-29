import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/authService";

function MechanicDashboard() {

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

            <h1>AutoMind LK — Mechanic Dashboard</h1>

            <h2>Welcome, {profile?.full_name}</h2>

            <p>Role: {profile?.role}</p>

            <h3>Mechanic Modules</h3>

            <ul>
                <li>Assigned Inspections</li>
                <li>Vehicle Checklists</li>
                <li>Inspection Evidence</li>
                <li>AI Damage Analysis Reviews</li>
                <li>Inspection Reports</li>
            </ul>

            {error && <p role="alert">{error}</p>}

            <button onClick={handleLogout}>
                Logout
            </button>

        </main>
    );
}

export default MechanicDashboard;