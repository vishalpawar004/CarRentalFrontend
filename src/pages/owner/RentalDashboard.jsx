import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Title from "../../components/owner/Title";
import { authFetch } from "../../Util/carFetch";

const RentalDashboard = () => {

    const [rentals, setRentals] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [pickuplocation,setPickupLocation] = useState([]);
    const [cars, setCars] = useState([]);

    const location = useLocation(); // 🔥 important

    const statusStyles = {
        BOOKED: "bg-blue-100 text-blue-700",
        PENDING: "bg-red-100 text-red-700",
        ONGOING: "bg-indigo-100 text-indigo-700",
        COMPLETED: "bg-green-100 text-green-700",
        CANCELLED: "bg-gray-200 text-gray-600",
    };

    // ---------------- LOAD CARS ----------------
    const loadCar = async () => {
        try {
            const data = await authFetch("/All-cars");
            setCars(data);
        } catch (error) {
            console.error("Car Load Error:", error);
        }
    };

    // ---------------- LOAD CUSTOMERS ----------------
    const loadCustomers = async () => {
        try {
            const data = await authFetch("/All-customer");
            setCustomers(data);
        } catch (error) {
            console.error("Customer Load Error:", error);
        }
    };

    // ---------------- LOAD RENTALS ----------------
    const loadRentals = async () => {
        try {
            const data = await authFetch("/All-Rental");
            setRentals(data);
        } catch (error) {
            console.error("Rental Load Error:", error);
        }
    };

    // 🔥 reload when navigating back
    useEffect(() => {
        loadRentals();
        loadCustomers();
        loadCar();
    }, [location]);

    // ---------------- HELPERS ----------------

    const getCustomerName = (id) => {
        const customer = customers.find(
            c => Number(c.customersId) === Number(id)
        );
        return customer ? customer.name : "—";
    };

    const getCarName = (id) => {
        const car = cars.find(
            c => Number(c.carId) === Number(id)
        );
        return car ? car.model : "—";
    };

    const getCarNumberPlate = (id) => {
        const car = cars.find(
            c => Number(c.carId) === Number(id)
        );
        return car ? car.numberPlate : "—";
    };

    const formatDate = (date) => {
        if (!date) return "-";
        return new Date(date).toLocaleDateString();
    };

    // ---------------- DELETE RENTAL ----------------
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this rental?"))
            return;

        try {

            await authFetch(`/rentalDelete/${id}`, {
                method: "DELETE"
            });

            setRentals(prev =>
                prev.filter(r => r.rentalId !== id)
            );

        } catch (error) {
            console.error("Delete Error:", error);
        }
    };

    return (
        <div className="px-4 pt-10 md:px-10 w-full">

            <div className="flex items-center justify-between">
                <Title
                    title="Manage Rentals"
                    subTitle="View and manage all rental records."
                />

                <Link to="/owner/addrental">
                    <button className="h-fit px-4 py-2 rounded-md bg-primary text-white text-sm font-medium flex items-center gap-2 hover:bg-primary/90">
                        <i className="bi bi-plus-lg"></i>
                        Add Rental
                    </button>
                </Link>
            </div>

            <div className="mt-6 bg-white rounded-lg shadow-sm border">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="px-4 py-3">#</th>
                                <th className="px-4 py-3">Customer</th>
                                <th className="px-4 py-3">Car</th>
                                <th className="px-4 py-3">Number Plate</th>
                                <th className="px-4 py-3">Pick-Up Location</th>

                                <th className="px-4 py-3">Rental Date</th>
                                <th className="px-4 py-3">Return Date</th>
                                <th className="px-4 py-3">Total Days</th>
                                 <th className="px-4 py-3">Total Price</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y">
                            {rentals.map((rental, index) => (
                                <tr key={rental.rentalId} className="hover:bg-gray-50">

                                    <td className="px-4 py-3">{index + 1}</td>
                                    <td className="px-4 py-3">{getCustomerName(rental.customersId)}</td>
                                    <td className="px-4 py-3">{getCarName(rental.carId)}</td>
                                    <td className="px-4 py-3">{getCarNumberPlate(rental.carId)}</td>
                                    <td className="px-4 py-3">{rental.pickupLocation}</td>
                                    <td className="px-4 py-3">{formatDate(rental.rentalDate)}</td>
                                    <td className="px-4 py-3">{formatDate(rental.returnDate)}</td>
                                    
                                    <td className="px-4 py-3">{rental.totalDays}</td>
                                    <td className="px-4 py-3">{rental.totalBilling}</td>

                                    <td className="px-4 py-3">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold
                                            ${statusStyles[rental.status]}`}
                                        >
                                            {rental.status}
                                        </span>
                                    </td>

                                    <td className="px-4 py-3">
                                        <div className="flex justify-center gap-2">

                                            <Link to={`/owner/updaterental/${rental.rentalId}`}>
                                                <button className="p-2 bg-yellow-50 text-yellow-600 rounded">
                                                    <i className="bi bi-pencil"></i>
                                                </button>
                                            </Link>

                                            <button
                                                onClick={() => handleDelete(rental.rentalId)}
                                                className="p-2 bg-red-50 text-red-600 rounded"
                                            >
                                                <i className="bi bi-trash"></i>
                                            </button>

                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {rentals.length === 0 && (
                                <tr>
                                    <td colSpan="9" className="text-center py-6 text-gray-500">
                                        No rentals found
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

export default RentalDashboard;
