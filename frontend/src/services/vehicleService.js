import { supabase } from "../lib/supabase";

export async function registerVehicle(vehicleData) {

    const { data, error } =
        await supabase.auth.getSession();

    if (error || !data.session) {
        throw new Error("Authentication required");
    }

    const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/vehicles`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",

                Authorization:
                    `Bearer ${data.session.access_token}`
            },

            body: JSON.stringify(vehicleData)
        }
    );

    const result = await response.json();

    if (!response.ok) {

        throw new Error(
            typeof result.detail === "string"
                ? result.detail
                : JSON.stringify(result.detail || result)
        );
    }

    return result;
}
async function getVehicleAccessToken() {

    const { data, error } =
        await supabase.auth.getSession();

    if (error || !data.session) {

        throw new Error(
            "Authentication required"
        );
    }

    return data.session.access_token;
}


export async function getVehicles({
    page = 1,
    pageSize = 10,
    search = ""
} = {}) {

    const token = await getVehicleAccessToken();

    const params = new URLSearchParams({
        page: String(page),
        page_size: String(pageSize)
    });

    if (search.trim()) {

        params.set(
            "search",
            search.trim()
        );
    }

    const response = await fetch(

        `${import.meta.env.VITE_API_BASE_URL}/vehicles?${params}`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const result = await response.json();

    if (!response.ok) {

        throw new Error(
            typeof result.detail === "string"
                ? result.detail
                : "Failed to retrieve vehicles"
        );
    }

    return result;
}


export async function getVehicleById(vehicleId) {

    const token = await getVehicleAccessToken();

    const response = await fetch(

        `${import.meta.env.VITE_API_BASE_URL}/vehicles/${encodeURIComponent(vehicleId)}`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const result = await response.json();

    if (!response.ok) {

        throw new Error(
            typeof result.detail === "string"
                ? result.detail
                : "Failed to retrieve vehicle"
        );
    }

    return result;
}

export async function updateVehicle(
    vehicleId,
    vehicleData
) {

    const token = await getVehicleAccessToken();

    const response = await fetch(

        `${import.meta.env.VITE_API_BASE_URL}/vehicles/${encodeURIComponent(vehicleId)}`,

        {
            method: "PATCH",

            headers: {
                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify(vehicleData)
        }

    );

    const result = await response.json();

    if (!response.ok) {

        throw new Error(
            typeof result.detail === "string"
                ? result.detail
                : JSON.stringify(
                    result.detail || result
                )
        );
    }

    return result;
}