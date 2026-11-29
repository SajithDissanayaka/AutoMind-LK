import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ allowedRoles }) {

    const {
        isAuthenticated,
        loading,
        profile,
        profileError
    } = useAuth();

    if (loading) {
        return <p>Verifying your account...</p>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (profileError || !profile || !profile.is_active) {
        return <Navigate to="/unauthorized" replace />;
    }

    if (
        allowedRoles &&
        !allowedRoles.includes(profile.role)
    ) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;