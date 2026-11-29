import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { ROLE_ROUTES } from "./roleRoutes";

function RoleRedirect() {

    const {
        loading,
        isAuthenticated,
        profile,
        profileError
    } = useAuth();

    if (loading) {
        return <p>Loading AutoMind LK...</p>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (profileError || !profile || !profile.is_active) {
        return <Navigate to="/unauthorized" replace />;
    }

    const destination = ROLE_ROUTES[profile.role];

    return (
        <Navigate
            to={destination || "/unauthorized"}
            replace
        />
    );
}

export default RoleRedirect;