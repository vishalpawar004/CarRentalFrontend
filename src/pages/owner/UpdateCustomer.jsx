import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const UpdateCustomer = () => {
const { id } = useParams();
const navigate = useNavigate();

const [customer, setCustomer] = useState(null);
const [loading, setLoading] = useState(true);
const [updating, setUpdating] = useState(false);

useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`http://localhost:8095/customerSingle/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
        .then((res) => {
            if (!res.ok) throw new Error("Customer not found");
            return res.json();
        })
        .then((data) =>
            setCustomer({
                ...data,
                address: data.address || {
                    city: "",
                    street: "",
                    houseType: "",
                    pinCode: "",
                },
            })
        )
        .catch((err) => {
            alert(err.message);
            navigate("/owner/customer");
        })
        .finally(() => setLoading(false));

}, [id]);


    // 🔹 Update customer
  const updateCustomer = async () => {
    const token = localStorage.getItem("token");

    setUpdating(true);

    try {
        const response = await fetch(
            `http://localhost:8095/customerUpdate/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(customer),
            }
        );

        if (!response.ok) throw new Error("Update failed");

        alert("Customer updated successfully ✅");
        navigate("/owner/customer");

    } catch (error) {
        alert(error.message);
    } finally {
        setUpdating(false);
    }
};



   if (loading)
    return (
        <p className="text-center mt-10 text-gray-500">
            Loading...
        </p>
    );

if (!customer)
    return (
        <p className="text-center mt-10 text-red-500">
            Customer not found
        </p>
    );
    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-6 text-gray-800">
                Update Customer
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>
                    <label className="block text-sm text-gray-600 mb-1">Name</label>
                    <input
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        value={customer.name}
                        onChange={(e) =>
                            setCustomer({ ...customer, name: e.target.value })
                        }
                    />
                </div>

                <div>
                    <label className="block text-sm text-gray-600 mb-1">Email</label>
                    <input
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        value={customer.email}
                        onChange={(e) =>
                            setCustomer({ ...customer, email: e.target.value })
                        }
                    />
                </div>

                <div>
                    <label className="block text-sm text-gray-600 mb-1">Phone</label>
                    <input
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        value={customer.phone}
                        onChange={(e) =>
                            setCustomer({ ...customer, phone: e.target.value })
                        }
                    />
                </div>

                <div>
                    <label className="block text-sm text-gray-600 mb-1">Status</label>
                    <select
                        className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        value={customer.status}
                        onChange={(e) =>
                            setCustomer({ ...customer, status: e.target.value })
                        }
                    >
                        <option value="">Select Status</option>
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="INACTIVE">INACTIVE</option>
                    </select>
                </div>

            </div>

            <h3 className="mt-6 mb-3 font-medium text-gray-700">
                Address Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <input
                    className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                    placeholder="City"
                    value={customer.address.city}
                    onChange={(e) =>
                        setCustomer({
                            ...customer,
                            address: { ...customer.address, city: e.target.value },
                        })
                    }
                />

                <input
                    className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                    placeholder="Street"
                    value={customer.address.street}
                    onChange={(e) =>
                        setCustomer({
                            ...customer,
                            address: { ...customer.address, street: e.target.value },
                        })
                    }
                />

                <select
                    className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                    value={customer.address.houseType || ""}
                    onChange={(e) =>
                        setCustomer({
                            ...customer,
                            address: {
                                ...customer.address,
                                houseType: e.target.value,
                            },
                        })
                    }
                >
                    <option value="">Select House Type</option>
                    <option value="FLAT">FLAT</option>
                    <option value="VILLA">VILLA</option>
                    <option value="BUNGALOW">BUNGALOW</option>
                </select>


                <input
                    className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
                    placeholder="Pin Code"
                    value={customer.address.pinCode || ""}
                    onChange={(e) =>
                        setCustomer({
                            ...customer,
                            address: {
                                ...customer.address,
                                pinCode: e.target.value,
                            },
                        })
                    }
                />


            </div>

            <button
                onClick={updateCustomer}
                disabled={updating}
                className="mt-6 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            >
                {updating ? "Updating..." : "Update Customer"}
            </button>
        </div>
    );
};

export default UpdateCustomer;
