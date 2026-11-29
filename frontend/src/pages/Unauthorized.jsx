import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/authService";

function Unauthorized() {

    const { profile, profileError } = useAuth();
    const [error, setError] = useState("");

    const handleLogout = async () => {
        try {
            await logoutUser();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <main style={{
            padding: "60px",
            textAlign: "center"
        }}>

            <h1>Access Denied</h1>

            <p>
                You do not have permission to access this page.
            </p>

            {profileError && <p>{profileError}</p>}

            {profile?.is_active && (
                <Link to="/">Return to Dashboard</Link>
            )}

            <p>
                <button onClick={handleLogout}>
                    Logout
                </button>
            </p>

            {error && <p role="alert">{error}</p>}

        </main>
    );
}

export default Unauthorized;