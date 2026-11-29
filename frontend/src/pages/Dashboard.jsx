import { useState, useEffect} from "react";

import { useAuth } from "../context/AuthContext";
import { logoutUser, getMyProfile, checkRoleAccess } from "../services/authService";


function Dashboard() {

    const { user } = useAuth();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const [accessResult, setAccessResult] = useState("");
    const [accessError, setAccessError] = useState("");


    const handleLogout = async () => {

        setError("");
        setLoading(true);

        try {

            await logoutUser();

        } catch (err) {

            setError(
                err.message || "Logout failed."
            );

        } finally {

            setLoading(false);

        }
    };
    const handleRoleTest = async (role) => {

    setAccessResult("");
    setAccessError("");

    try {

        const result = await checkRoleAccess(role);

        setAccessResult(result.message);

    } catch (err) {

        setAccessError(err.message);

    }
};


    return (
        <main style={{ padding: "40px" }}>

            <h1>AutoMind LK Dashboard</h1>

            <h2>
                Welcome, {
                    user?.user_metadata?.full_name
                    || "User"
                }
            </h2>

            <p>
                Email: {user?.email}
            </p>

            <p style={{ color: "green" }}>
                Authentication Successful
            </p>


            {error && (
                <p role="alert">{error}</p>
            )}


            <button
                onClick={handleLogout}
                disabled={loading}
            >
                {loading
                    ? "Signing out..."
                    : "Logout"}
            </button>

        </main>

        
    );
    <section style={{ marginTop: "30px" }}>

    <h3>Role-Based Access Testing</h3>

    <div style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap"
    }}>

        <button
            onClick={() => handleRoleTest("customer")}
        >
            Test Customer Access
        </button>

        <button
            onClick={() => handleRoleTest("mechanic")}
        >
            Test Mechanic Access
        </button>

        <button
            onClick={() => handleRoleTest("admin")}
        >
            Test Admin Access
        </button>

    </div>

    {accessResult && (
        <p role="status" style={{ color: "green" }}>
            {accessResult}
        </p>
    )}

    {accessError && (
        <p role="alert" style={{ color: "red" }}>
            {accessError}
        </p>
    )}

</section>
    {profile && (

    <div>

        <h3>Verified Backend Profile</h3>

        <p>Name: {profile.full_name}</p>

        <p>Role: {profile.role}</p>

        <p>
            Account Status:
            {profile.is_active ? " Active" : " Inactive"}
        </p>

    </div>

)}

{profileError && (
    <p role="alert" style={{ color: "red" }}>
        {profileError}
    </p>
)}
}
const [profile, setProfile] = useState(null);

const [profileError, setProfileError] = useState("");

useEffect(() => {

    let active = true;

    getMyProfile()
        .then((data) => {

            if (active) {
                setProfile(data);
            }

        })
        .catch((err) => {

            if (active) {
                setProfileError(err.message);
            }

        });

    return () => {
        active = false;
    };

}, []);

export default Dashboard;