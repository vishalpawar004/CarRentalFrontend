import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Title from "../../components/owner/Title";
import { authFetch } from "../../Util/authFetch";

const CustomerDashboard = () => {
  const [customers, setCustomers] = useState([]);
  const navigate = useNavigate();


  const loadCustomers = async () => {
    try {
       const response = await authFetch("/All-customer");
        const data = await response.json();
      if (Array.isArray(data)) {
        setCustomers(data);
      } else if (Array.isArray(data.data)) {
        setCustomers(data.data);
      } else if (Array.isArray(data.content)) {
        setCustomers(data.content);
      } else {
        // console.error("Unexpected response shape:", data);
        setCustomers([]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Delete the Customer
  // Delete customer API call
 const deleteCustomerById = async (id) => {
  try {
    const response = await authFetch(`/customerDelete/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Delete failed");
    }

    setCustomers((prev) => prev.filter((c) => c.customersId !== id));

    return true;
  } catch (error) {
    console.error("Delete error:", error.message);
    return false;
  }
};


  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) return;

    const success = await deleteCustomerById(id);

    if (success) {
      alert("Customer deleted successfully");

      // ✅ Remove from UI immediately
      setCustomers(prev =>
        prev.filter(customer => customer.customersId !== id)
      );
    } else {
      alert("Failed to delete customer");
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);


  // toggle
 const toggleCustomerStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE";

    try {
        const response = await authFetch(`/customerStatus/${id}`, {
            method: "PUT",
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        // 🔄 instant UI update
        setCustomers((prev) =>
            prev.map((c) =>
                c.customersId === id ? { ...c, status: newStatus } : c
            )
        );
    } catch (error) {
        alert(error.message);
    }
};

  return (
    <div className="px-4 pt-10 md:px-10 w-full">

      {/* Header Row */}
      <div className="flex items-center justify-between">
        <Title
          title="Manage Customers"
          subTitle="View, edit and manage all registered customers."
        />

        {/* Add Customer Button */}
        <Link to="/owner/addcustomer">
          <button
            className="h-fit px-4 py-2 rounded-md bg-primary text-white text-sm font-medium flex items-center gap-2 hover:bg-primary/90"
          >
            <i className="bi bi-plus-lg"></i>
            Add Customer
          </button>
        </Link>
      </div>

      {/* Card */}
      <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 sticky top-0 z-10">
              <tr>
                <th className="px-4 py-3 font-semibold">#</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold hidden md:table-cell">
                  Email
                </th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold hidden md:table-cell">
                  City
                </th>
                <th className="px-4 py-3 font-semibold hidden md:table-cell">
                  Street
                </th>
                <th className="px-4 py-3 font-semibold">
                  Licence No
                </th>
                <th className="px-4 py-3 font-semibold">
                  Status
                </th>
                <th className="px-4 py-3 font-semibold text-center">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {Array.isArray(customers) && customers.map((customer, index) => (
                <tr
                  key={customer.customersId}
                  className="hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3 text-gray-500">
                    {index + 1}
                  </td>

                  <td className="px-4 py-3 font-medium text-gray-800">
                    {customer.name}
                  </td>

                  <td className="px-4 py-3 hidden md:table-cell">
                    {customer.email}
                  </td>

                  <td className="px-4 py-3">
                    {customer.phone}
                  </td>

                  <td className="px-4 py-3 hidden md:table-cell">
                    {customer.address?.city || "-"}
                  </td>

                  <td className="px-4 py-3 hidden md:table-cell">
                    {customer.address?.street || "-"}
                  </td>

                  <td className="px-4 py-3">
                    {customer.licenseNumber}
                  </td>


                  <td className="px-4 py-3">
                    <button
                      onClick={() =>
                        toggleCustomerStatus(customer.customersId, customer.status)
                      }
                      className={`px-3 py-1 text-xs font-semibold rounded-full transition
                        ${customer.status === "ACTIVE"
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-red-100 text-red-700 hover:bg-red-200"
                        }`}
                      title="Click to change status"
                    >
                      {customer.status || "N/A"}
                    </button>
                  </td>


                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                      <button className="p-2 rounded-md text-blue-600 bg-blue-50 hover:bg-blue-100">
                        <i className="bi bi-eye"></i>
                      </button>
                      <Link to={`/owner/updatecustomer/${customer.customersId}`}>
                        <button className="p-2 rounded-md text-yellow-600 bg-yellow-50 hover:bg-yellow-100">
                          <i className="bi bi-pencil"></i>
                        </button>
                      </Link>
                      <button className="p-2 rounded-md text-red-600 bg-red-50 hover:bg-red-100" onClick={() => handleDelete(customer.customersId)}>

                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {customers.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="px-4 py-6 text-center text-gray-500"
                  >
                    No customers found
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

export default CustomerDashboard;
