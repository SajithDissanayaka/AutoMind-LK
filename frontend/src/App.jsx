import {
    BrowserRouter,
    Routes,
    Route,
    useNavigate
} from "react-router";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./routes/ProtectedRoute";
import GuestRoute from "./routes/GuestRoute";
import RoleRedirect from "./routes/RoleRedirect";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MechanicDashboard from "./pages/MechanicDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";


function LoginPage() {

    const navigate = useNavigate();

    return (
        <Login
            onRegister={() => navigate("/register")}
        />
    );
}


function RegisterPage() {

    const navigate = useNavigate();

    return (
        <Register
            onLogin={() => navigate("/login")}
        />
    );
}


function App() {

    return (
        <BrowserRouter>

            <AuthProvider>

                <Routes>

                    <Route
                        path="/"
                        element={<RoleRedirect />}
                    />

                    {/* Guest Routes */}

                    <Route element={<GuestRoute />}>

                        <Route
                            path="/login"
                            element={<LoginPage />}
                        />

                        <Route
                            path="/register"
                            element={<RegisterPage />}
                        />

                    </Route>


                    {/* Customer Routes */}

                    <Route element={
                        <ProtectedRoute
                            allowedRoles={["customer"]}
                        />
                    }>

                        <Route
                            path="/dashboard"
                            element={<Dashboard />}
                        />

                    </Route>


                    {/* Mechanic Routes */}

                    <Route element={
                        <ProtectedRoute
                            allowedRoles={["mechanic"]}
                        />
                    }>

                        <Route
                            path="/mechanic/dashboard"
                            element={<MechanicDashboard />}
                        />

                    </Route>


                    {/* Admin Routes */}

                    <Route element={
                        <ProtectedRoute
                            allowedRoles={["admin"]}
                        />
                    }>

                        <Route
                            path="/admin/dashboard"
                            element={<AdminDashboard />}
                        />

                    </Route>


                    {/* Error Pages */}

                    <Route
                        path="/unauthorized"
                        element={<Unauthorized />}
                    />

                    <Route
                        path="*"
                        element={<NotFound />}
                    />

                </Routes>

            </AuthProvider>

        </BrowserRouter>
    );
}

export default App;