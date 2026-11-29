import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

function GuestRoute() {

    const {
        loading,
        isAuthenticated
    } = useAuth();

    if (loading) {
        return <p>Loading AutoMind LK...</p>;
    }

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}

export default GuestRoute;