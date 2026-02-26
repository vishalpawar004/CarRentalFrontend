import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { authFetch } from "../../Util/carFetch";

const UpdateRental = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [rental, setRental] = useState(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    // 🔹 Load rental
    useEffect(() => {
        authFetch(`/rentalSingle/${id}`)
            .then((data) => setRental(data))
            .catch((err) => {
                alert(err.message);
                navigate("/owner/rental-dashboard");
            })
            .finally(() => setLoading(false));
    }, [id, navigate]);
    // 🔹 Update rental
    const updateRentalStatus = async () => {
        setUpdating(true);

        try {
            await authFetch(`/rentalUpdate/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    status: rental.status,
                    returnDate: rental.returnDate,
                }),
            });

            alert("Rental updated successfully ✅");
            navigate("/owner/rental-dashboard");

        } catch (error) {
            alert(error.message);
        } finally {
            setUpdating(false);
        }
    };

    if (loading)
        return <p className="text-center mt-10 text-gray-500">Loading...</p>;

    if (!rental) return null;

    const isFinal =
        rental.status === "COMPLETED" || rental.status === "CANCELLED";

    return (
        <div className="max-w-xl mx-auto mt-10 bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-6 text-gray-800">
                Update Rental Status
            </h2>

            {/* STATUS */}
            <div className="mb-4">
                <label className="block text-sm text-gray-600 mb-1">
                    Rental Status
                </label>

                <select
                    className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                    value={rental.status}
                    // disabled={isFinal}
                    onChange={(e) =>
                        setRental({
                            ...rental,
                            status: e.target.value,
                            returnDate:
                                e.target.value === "COMPLETED"
                                    ? new Date().toISOString().split("T")[0]
                                    : rental.returnDate,
                        })
                    }
                >
                    <option value="">Select Status</option>
                    <option value="PENDING">PENDING</option>
                    <option value="BOOKED">BOOKED</option>
                    {/* <option value="ONGOING">ONGOING</option> */}
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="CANCELLED">CANCELLED</option>
                </select>

                {isFinal && (
                    <p className="text-xs text-gray-500 mt-1">
                        Completed or cancelled rentals cannot be modified.
                    </p>
                )}
            </div>

            {/* RETURN DATE */}
            <div className="mb-4">
                <label className="block text-sm text-gray-600 mb-1">
                    Return Date
                </label>

                <input
                    type="date"
                    className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                    value={rental.returnDate || ""}
                    min={rental.rentalDate || ""}
                    disabled={rental.status !== "COMPLETED"}
                    onChange={(e) => {
                        if (
                            rental.rentalDate &&
                            e.target.value <= rental.rentalDate
                        ) {
                            alert("Return date must be greater than rental date");
                            return;
                        }
                        setRental({ ...rental, returnDate: e.target.value });
                    }}
                />

                {rental.status !== "COMPLETED" && (
                    <p className="text-xs text-gray-400 mt-1">
                        Return date can be set only when rental is completed.
                    </p>
                )}
            </div>

            {/* BUTTON */}
            <button
                onClick={updateRentalStatus}
                // disabled={updating || isFinal}
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            >
                {updating ? "Updating..." : "Update Rental"}
            </button>
        </div>
    );
};

export default UpdateRental;
