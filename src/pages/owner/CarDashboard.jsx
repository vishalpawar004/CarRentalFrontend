import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Title from "../../components/owner/Title";
import { authFetch } from "../../Util/authFetch";
import { useLocation } from "react-router-dom";

const CarDashboard = () => {
    const [cars, setCars] = useState([]);
    const location = useLocation();
    /* ================= LOAD CARS ================= */
    const loadCars = async () => {
        try {
            const response = await authFetch("/All-cars");
            const data = await response.json();

            if (Array.isArray(data)) {
                setCars(data);
            } else if (Array.isArray(data.data)) {
                setCars(data.data);
            } else if (Array.isArray(data.content)) {
                setCars(data.content);
            } else {
                // console.error("Unexpected response shape:", data);
                setCars([]);
            }

        } catch (error) {
            console.error("Failed to load cars:", error);
            setCars([]);
        }
    };


    useEffect(() => {
        loadCars();
    }, [location]);


    /* ================= TOGGLE STATUS ================= */
    const toggleCarStatus = async (id, currentStatus) => {

        const newStatus =
            currentStatus === "AVAILABLE" ? "UNAVAILABLE" : "AVAILABLE";

        try {
            const response = await authFetch(`/carStatus/${id}`, {
                method: "PUT",
                body: JSON.stringify({ status: newStatus }),
            });

            if (!response.ok) {
                throw new Error(await response.text());
            }

            setCars(prev =>
                prev.map(c =>
                    c.carId === id ? { ...c, status: newStatus } : c
                )
            );

        } catch (error) {
            alert(error.message);
        }
    };





    return (
        <div className="px-4 pt-10 md:px-10 w-full">
            {/* Header */}
            <div className="flex items-center justify-between">
                <Title
                    title="Manage Cars"
                    subTitle="View, add and manage all registered cars."
                />

                <Link to="/owner/addcar">
                    <button className="h-fit px-4 py-2 rounded-md bg-primary text-white text-sm font-medium flex items-center gap-2">
                        <i className="bi bi-plus-lg"></i>
                        Add Car
                    </button>
                </Link>
            </div>

            {/* Table */}
            <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="px-4 py-3">#</th>
                                <th className="px-4 py-3">Brand</th>
                                <th className="px-4 py-3">Model</th>
                                <th className="px-4 py-3">Number Plate</th>
                                <th className="px-4 py-3">Seating</th>
                                <th className="px-4 py-3">Category</th>
                                <th className="px-4 py-3">Fuel</th>
                                <th className="px-4 py-3">Location</th>
                                <th className="px-4 py-3">Price/Day</th>
                                <th className="px-4 py-3">Image</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y">
                            {Array.isArray(cars) && cars.map((car, index) => (
                                <tr key={car.carId} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 text-gray-500">
                                        {index + 1}
                                    </td>

                                    <td className="px-4 py-3 font-medium">
                                        {car.brand}
                                    </td>
                                    <td className="px-4 py-3">{car.model}</td>
                                    <td className="px-4 py-3">
                                        {car.numberPlate}
                                    </td>
                                    <td className="px-4 py-3">
                                        {car.seatingCapacity}
                                    </td>

                                    <td className="px-4 py-3">
                                        {car.category}
                                    </td>
                                    <td className="px-4 py-3">
                                        {car.fuelType}
                                    </td>
                                    <td className="px-4 py-3">
                                        {car.location}
                                    </td>
                                    <td className="px-4 py-3">
                                        ₹{car.pricePerDat}
                                    </td>

                                    {/* IMAGE */}
                                    <td className="px-4 py-3">
                                        {car.image ? (
                                            <img
                                                src={`http://localhost:8095/uploads/${car.image}`}
                                                alt="car"
                                                className="w-16 h-10 object-cover rounded"
                                            />
                                        ) : (
                                            <span className="text-gray-400 text-xs">
                                                No Image
                                            </span>
                                        )}
                                    </td>

                                    {/* STATUS */}
                                    <td className="px-4 py-3">
                                        <button
                                            onClick={() =>
                                                toggleCarStatus(car.carId, car.status)
                                            }
                                            className={`px-3 py-1 text-xs font-semibold rounded-full
                                                    ${car.status === "UNAVAILABLE"
                                                    ? "bg-red-100 text-red-700"
                                                    : "bg-green-100 text-green-700"
                                                }`}
                                        >
                                            {car.status}
                                        </button>
                                    </td>



                                    {/* ACTIONS */}
                                    <td className="px-4 py-3">
                                        <div className="flex justify-center gap-2">
                                            <button className="p-2 bg-blue-50 text-blue-600 rounded-md">
                                                <i className="bi bi-eye"></i>
                                            </button>

                                            <Link
                                                to={`/owner/updatecar/${car.carId}`}
                                            >
                                                <button className="p-2 rounded-md text-yellow-600 bg-yellow-50 hover:bg-yellow-100">
                                                    <i className="bi bi-pencil"></i>
                                                </button>
                                            </Link>

                                            <button className="p-2 bg-red-50 text-red-600 rounded-md">
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {cars.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="10"
                                        className="px-4 py-6 text-center text-gray-500"
                                    >
                                        No cars found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default CarDashboard;
