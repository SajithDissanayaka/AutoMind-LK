import { useState } from "react";

import {
    getVehicles,
    getVehicleById,
    updateVehicle
} from "../services/vehicleService";


function VehicleListTest() {

    const [vehicles, setVehicles] = useState([]);

    const [selected, setSelected] = useState(null);

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const [total, setTotal] = useState(0);

    const [totalPages, setTotalPages] = useState(0);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [editing, setEditing] = useState(null);

    const [editMileage, setEditMileage] = useState("");

    const [editColor, setEditColor] = useState("");

    const [success, setSuccess] = useState("");


    const loadVehicles = async (targetPage = 1) => {

        setLoading(true);
        setError("");
        setSelected(null);

        try {

            const result = await getVehicles({
                page: targetPage,
                pageSize: 5,
                search
            });

            setVehicles(result.items);
            setPage(result.page);
            setTotal(result.total);
            setTotalPages(result.total_pages);

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);

        }
    };


    const loadDetails = async (vehicleId) => {

        setLoading(true);
        setError("");
        setSelected(null);

        try {

            const result = await getVehicleById(
                vehicleId
            );

            setSelected(result);

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);

        }
    };
    
const handleUpdate = async (event) => {

    event.preventDefault();

    if (!editing) {
        return;
    }

    setError("");
    setSuccess("");

    const mileage = Number(editMileage);

    if (
        !editMileage.trim() ||
        !Number.isInteger(mileage) ||
        mileage < 0 ||
        mileage > 2147483647
    ) {

        setError("Please enter a valid mileage.");

        return;
    }

    const payload = {};

    if (mileage !== editing.mileage_km) {

        payload.mileage_km = mileage;
    }

    const color = editColor.trim() || null;

    if (color !== editing.color) {

        payload.color = color;
    }

    if (Object.keys(payload).length === 0) {

        setError("No changes detected.");

        return;
    }

    setLoading(true);

    try {

        const updatedVehicle = await updateVehicle(
            editing.id,
            payload
        );

        setVehicles(previous =>
            previous.map(vehicle =>

                vehicle.id === updatedVehicle.id

                    ? updatedVehicle

                    : vehicle
            )
        );

        setSelected(previous =>

            previous?.id === updatedVehicle.id

                ? updatedVehicle

                : previous
        );

        setEditing(null);

        setSuccess(
            "Vehicle updated successfully."
        );

    } catch (err) {

        setError(err.message);

    } finally {

        setLoading(false);

    }
};


    return (

        <section style={{ marginTop: "30px" }}>

            <h2>My Vehicles</h2>

            <input
                type="text"
                value={search}
                maxLength={100}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
                placeholder="Search brand, model..."
            />

            <button
                onClick={() => loadVehicles(1)}
                disabled={loading}
            >
                Load Vehicles
            </button>

            <p>Total vehicles: {total}</p>

            {loading && <p>Loading...</p>}

            {error && (
                <p role="alert" style={{ color: "red" }}>
                    {error}
                </p>
            )}

            {vehicles.map((vehicle) => (

                <div
                    key={vehicle.id}
                    style={{
                        border: "1px solid #ccc",
                        padding: "15px",
                        marginBottom: "10px"
                    }}
                >

                    <h3>
                        {vehicle.brand} {vehicle.model}
                    </h3>

                    <p>Year: {vehicle.manufacture_year}</p>

                    <p>Mileage: {vehicle.mileage_km} km</p>

                    <p>Fuel: {vehicle.fuel_type}</p>

                    <button
                        disabled={loading}
                        onClick={() => loadDetails(vehicle.id)}
                    >
                        View Details
                    </button>
                    <button
                        disabled={loading}
                        onClick={() => handleEdit(vehicle)}
                        style={{ marginLeft: "10px" }}>
                        Edit Vehicle
                    </button>

                </div>

            ))}

            <button
                disabled={page <= 1 || loading}
                onClick={() => loadVehicles(page - 1)}
            >
                Previous
            </button>

            <span style={{ margin: "15px" }}>
                Page {totalPages === 0 ? 0 : page}
                {" / "}
                {totalPages}
            </span>

            <button
                disabled={page >= totalPages || loading}
                onClick={() => loadVehicles(page + 1)}
            >
                Next
            </button>

            {selected && (

                <div style={{ marginTop: "20px" }}>

                    <h3>Vehicle Details</h3>

                    <pre style={{
                        whiteSpace: "pre-wrap"
                    }}>

                        {JSON.stringify(selected, null, 2)}

                    </pre>

                </div>

            )}

            {editing && (

    <form
        onSubmit={handleUpdate}
        style={{
            border: "1px solid #ccc",
            padding: "20px",
            marginTop: "20px"
        }}
    >

        <h3>
            Edit {editing.brand} {editing.model}
        </h3>

        <label htmlFor="editMileage">
            Mileage (km)
        </label>

        <input
            id="editMileage"
            type="number"
            min="0"
            max="2147483647"
            step="1"
            value={editMileage}
            onChange={(e) =>
                setEditMileage(e.target.value)
            }
            required
        />

        <br /><br />

        <label htmlFor="editColor">
            Colour
        </label>

        <input
            id="editColor"
            type="text"
            maxLength={50}
            value={editColor}
            onChange={(e) =>
                setEditColor(e.target.value)
            }
        />

        <br /><br />

        <button
            type="submit"
            disabled={loading}
        >
            {loading ? "Saving..." : "Save Changes"}
        </button>

        <button
            type="button"
            disabled={loading}
            onClick={() => setEditing(null)}
            style={{ marginLeft: "10px" }}
        >
            Cancel
        </button>

    </form>

)}

{success && (
    <p role="status" style={{ color: "green" }}>
        {success}
    </p>
)}

        </section>
    );
}

export default VehicleListTest;