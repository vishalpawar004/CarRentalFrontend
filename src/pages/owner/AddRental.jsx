import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Title from "../../components/owner/Title";
import { useFormik } from "formik";
import { authFetch } from "../../Util/carFetch";

const AddRental = () => {
    const navigate = useNavigate();
    const today = new Date().toISOString().split("T")[0];
    const puneLocations = [
        "Shivajinagar",
        "Hinjewadi",
        "Wakad",
        "Baner",
        "Kothrud",
        "Hadapsar",
        "Magarpatta",
        "Viman Nagar",
        "Kharadi",
        "Pimpri",
    ];

    const [customers, setCustomers] = useState([]);
    const [cars, setCars] = useState([]);

    const initialValues = {
        customersId: "",
        carId: "",
        rentalDate: "",
        pickupLocation: "",
        returnDate: "",
        totalDays: "",
        status: "BOOKED",
    };

    // Load customers and cars
    useEffect(() => {
        authFetch("/All-customer").then(setCustomers);
        authFetch("/All-cars").then(setCars);
    }, []);

    const formik = useFormik({
        initialValues,
        onSubmit: (values) => {
            saveRental(values);
        },
    });

    // Auto-calculate total days
    useEffect(() => {
        const { rentalDate, returnDate } = formik.values;

        if (rentalDate && returnDate) {
            const start = new Date(rentalDate);
            const end = new Date(returnDate);

            const diffTime = end - start;
            const days = diffTime / (1000 * 60 * 60 * 24);

            if (days >= 0) {
                formik.setFieldValue("totalDays", days + 1);
            }
        }
    }, [formik.values.rentalDate, formik.values.returnDate]);

    async function saveRental(values) {
        try {
            await authFetch("/add-rental", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
            });

            alert("Rental added successfully!");
            navigate("/owner/rental-dashboard");
        } catch (err) {
            console.error(err);
            alert("Failed to add rental");
        }
    }

    return (
        <div className="px-4 py-10 md:px-10 flex-1">
            <Title title="Add Rental" subTitle="Create a new rental booking." />

            <form
                onSubmit={formik.handleSubmit}
                className="mt-6 max-w-3xl bg-white p-6 rounded-lg border shadow-sm flex flex-col gap-6"
            >
                {/* Customer + Car */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                        <label>Customer</label>
                        <select
                            name="customersId"
                            className="px-3 py-2 border rounded-md"
                            value={formik.values.customersId}
                            onChange={formik.handleChange}
                            required
                        >
                            <option value="">Select Customer</option>
                            {customers
                                .filter((customer) => customer.status === "ACTIVE")
                                .map((customer) => (
                                    <option
                                        key={customer.customersId}
                                        value={customer.customersId}
                                    >
                                        {customer.name}
                                    </option>
                                ))}
                        </select>
                    </div>

                    <div className="flex flex-col">
                        <label>Car</label>
                        <select
                            name="carId"
                            className="px-3 py-2 border rounded-md"
                            value={formik.values.carId}
                            onChange={formik.handleChange}
                            required
                        >
                            <option value="">Select Car</option>
                            {cars
                                .filter((car) => car.status === "AVAILABLE")
                                .map((car) => (
                                    <option key={car.carId} value={car.carId}>
                                        {car.model}
                                    </option>
                                ))}
                        </select>
                    </div>
                </div>

                {/* Dates + Location */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex flex-col">
                        <label>Rental Date</label>
                        <input
                            type="date"
                            name="rentalDate"
                            className="px-3 py-2 border rounded-md"
                            value={formik.values.rentalDate}
                            onChange={formik.handleChange}
                            min={today} 
                            required
                        />
                    </div>

                    <div className="flex flex-col">
                        <label>Return Date</label>
                        <input
                            type="date"
                            name="returnDate"
                            className="px-3 py-2 border rounded-md"
                            value={formik.values.returnDate}
                            onChange={formik.handleChange}
                            min={today} 
                            required
                        />
                    </div>

                    <div className="flex flex-col">
                        <label>Pick-up Location</label>
                        <select
                            name="pickupLocation"
                            className="px-3 py-2 border rounded-md"
                            value={formik.values.pickupLocation}
                            onChange={formik.handleChange}
                            required
                        >
                            <option value="">Select Location</option>
                            {puneLocations.map((loc, index) => (
                                <option key={index} value={loc}>
                                    {loc}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

               

                {/* Status */}
                <div className="flex flex-col max-w-xs">
                    <label>Status</label>
                    <select
                        name="status"
                        className="px-3 py-2 border rounded-md"
                        value={formik.values.status}
                        onChange={formik.handleChange}
                    >
                        <option value="BOOKED">BOOKED</option>
                        <option value="PENDING">PENDING</option>
                        <option value="COMPLETED">COMPLETED</option>
                        
                        <option value="CANCELLED">CANCELLED</option>
                    </select>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t">
                    <button
                        type="button"
                        onClick={() => navigate("/owner/rental-dashboard")}
                        className="px-5 py-2 border rounded-md"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="px-5 py-2 bg-primary text-white rounded-md"
                    >
                        Save Rental
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddRental;
