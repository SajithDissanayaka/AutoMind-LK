import { supabase } from "../lib/supabase";

export async function registerUser({
    fullName,
    email,
    password
}) {
    const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,

        options: {
            data: {
                full_name: fullName.trim()
            },
            emailRedirectTo: window.location.origin + "/"
        }
    });

    if (error) {
        throw error;
    }

    return data;
}

export async function loginUser(email, password) {

    const { data, error } =
        await supabase.auth.signInWithPassword({
            email: email.trim(),
            password
        });

    if (error) {
        throw error;
    }

    return data;
}


export async function logoutUser() {

    const { error } = await supabase.auth.signOut({
        scope: "local"
    });

    if (error) {
        throw error;
    }
}

export async function getMyProfile() {

    const { data, error } =
        await supabase.auth.getSession();

    if (error || !data.session) {

        throw new Error(
            "Authentication required"
        );
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/auth/me`,
        {
            headers: {
                Authorization:
                    `Bearer ${data.session.access_token}`
            }
        }
    );

    if (!response.ok) {

        const result = await response.json()
            .catch(() => ({}));

        throw new Error(
            result.detail || "Failed to load profile"
        );
    }

    return response.json();
}

export async function checkRoleAccess(role) {

    const allowedRoles = [
        "customer",
        "mechanic",
        "admin"
    ];

    if (!allowedRoles.includes(role)) {
        throw new Error("Invalid role");
    }

    const { data, error } =
        await supabase.auth.getSession();

    if (error || !data.session) {
        throw new Error("Authentication required");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/auth/${role}-access`,
        {
            headers: {
                Authorization:
                    `Bearer ${data.session.access_token}`
            }
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            `${response.status}: ${result.detail}`
        );
    }

    return result;
}