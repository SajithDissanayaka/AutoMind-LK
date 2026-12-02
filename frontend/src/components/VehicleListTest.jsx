import { useState } from "react";

import {
    getVehicles,
    getVehicleById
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

        </section>
    );
}

export default VehicleListTest;