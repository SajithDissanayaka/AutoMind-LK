import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import { supabase } from "../lib/supabase";
import { getMyProfile } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);

    const [profileState, setProfileState] = useState({
        token: null,
        data: null,
        error: ""
    });

    const accessToken = session?.access_token ?? null;

    useEffect(() => {

        const {
            data: { subscription }
        } = supabase.auth.onAuthStateChange(
            (_event, currentSession) => {
                setSession(currentSession);
                setLoading(false);
            }
        );

        return () => subscription.unsubscribe();

    }, []);

    useEffect(() => {

        let active = true;

        if (!accessToken) {
            return;
        }

        getMyProfile()
            .then((data) => {
                if (active) {
                    setProfileState({
                        token: accessToken,
                        data,
                        error: ""
                    });
                }
            })
            .catch((err) => {
                if (active) {
                    setProfileState({
                        token: accessToken,
                        data: null,
                        error: err.message
                    });
                }
            });

        return () => {
            active = false;
        };

    }, [accessToken]);

    const profileMatchesSession =
        Boolean(accessToken) &&
        profileState.token === accessToken;

    const profile = profileMatchesSession
        ? profileState.data
        : null;

    const profileError = profileMatchesSession
        ? profileState.error
        : "";

    const profileLoading =
        Boolean(accessToken) && !profileMatchesSession;

    const value = {
        session,
        user: session?.user ?? null,
        profile,
        role: profile?.role ?? null,
        loading: loading || profileLoading,
        profileError,
        isAuthenticated: Boolean(session)
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used within AuthProvider"
        );
    }

    return context;
}