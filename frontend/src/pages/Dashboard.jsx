import { useState, useEffect} from "react";

import { useAuth } from "../context/AuthContext";
import { logoutUser, getMyProfile, checkRoleAccess } from "../services/authService";
import { registerVehicle } from "../services/vehicleService";
import VehicleListTest from "../components/VehicleListTest";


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
    const [vehicleResult, setVehicleResult] = useState(null);
const [vehicleError, setVehicleError] = useState("");
const [vehicleLoading, setVehicleLoading] = useState(false);

const handleVehicleTest = async () => {

    setVehicleError("");
    setVehicleResult(null);
    setVehicleLoading(true);

    try {

        const result = await registerVehicle({
            brand: "Toyota",
            model: "Prius",
            manufacture_year: 2018,
            registration_number: "ABC-1234",
            vehicle_type: "car",
            fuel_type: "hybrid",
            transmission: "automatic",
            engine_capacity_cc: 1800,
            mileage_km: 85000,
            color: "White",
            condition: "used"
        });

        setVehicleResult(result);

    } catch (err) {

        setVehicleError(err.message);

    } finally {

        setVehicleLoading(false);

    }
};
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

    <section style={{ marginTop: "30px" }}>

    <h3>Vehicle Registration Test</h3>

    <button
        onClick={handleVehicleTest}
        disabled={vehicleLoading}
    >
        {vehicleLoading
            ? "Registering..."
            : "Register Test Vehicle"}
    </button>

    {vehicleResult && (
        <div style={{ color: "green" }}>

            <h3>Vehicle Registered Successfully</h3>

            <p>Brand: {vehicleResult.brand}</p>

            <p>Model: {vehicleResult.model}</p>

            <p>Vehicle ID: {vehicleResult.id}</p>

            <p>Owner ID: {vehicleResult.owner_id}</p>

        </div>
    )}

    {vehicleError && (
        <p role="alert" style={{ color: "red" }}>
            {vehicleError}
        </p>
    )}

</section>

}, []);

export default Dashboard;