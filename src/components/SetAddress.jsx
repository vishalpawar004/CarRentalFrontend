import React from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { CustomerValidationRule } from "../Validation/CustomerValidation";
import { authFetch } from "../Util/authFetch";

const SetAddress = () => {
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            name: localStorage.getItem("username") || "",
            email: "",
            phone: "",
            status: "ACTIVE",
            licenseNumber: "",
            address: {
                houseNumber: "",
                houseType: "",
                street: "",
                city: "",
                pinCode: "",
            },
        },
        validationSchema: CustomerValidationRule,
        onSubmit: async (values) => {
            try {
                await authFetch("/add-Customer", {
                    method: "POST",
                    body: JSON.stringify(values),
                });

                alert("Customer saved successfully ✅");
                navigate("/");
            } catch (error) {
                console.error(error);
                alert("Error saving customer");
            }
        },
    });

    const {
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
    } = formik;

    return (
        <div className="px-4 py-10 md:px-10 flex-1">
            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-6 text-gray-600 text-sm mt-6 max-w-3xl bg-white p-6 rounded-lg border shadow-sm"
            >
                {/* Customer Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                        <label>Full Name</label>
                        <input
                            name="name"
                            value={values.name}
                            readOnly
                            className="px-3 py-2 mt-1 border rounded-md bg-gray-100"
                        />
                    </div>

                    <div className="flex flex-col">
                        <label>Email</label>
                        <input
                            name="email"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className="px-3 py-2 mt-1 border rounded-md"
                        />
                        {touched.email && errors.email && (
                            <small className="text-red-500">{errors.email}</small>
                        )}
                    </div>

                    <div className="flex flex-col">
                        <label>Phone</label>
                        <input
                            name="phone"
                            value={values.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className="px-3 py-2 mt-1 border rounded-md"
                        />
                        {touched.phone && errors.phone && (
                            <small className="text-red-500">{errors.phone}</small>
                        )}
                    </div>

                    <div className="flex flex-col">
                        <label>License Number</label>
                        <input
                            name="licenseNumber"
                            value={values.licenseNumber}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className="px-3 py-2 mt-1 border rounded-md"
                        />
                        {touched.licenseNumber && errors.licenseNumber && (
                            <small className="text-red-500">
                                {errors.licenseNumber}
                            </small>
                        )}
                    </div>
                </div>

                {/* Address */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <input
                        name="address.houseNumber"
                        placeholder="House Number"
                        value={values.address?.houseNumber || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="border p-2 rounded"
                    />

                    <input
                        name="address.street"
                        placeholder="Street"
                        value={values.address?.street || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="border p-2 rounded"
                    />

                    <input
                        name="address.city"
                        placeholder="City"
                        value={values.address?.city || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="border p-2 rounded"
                    />

                    <input
                        name="address.pinCode"
                        placeholder="Pin Code"
                        value={values.address?.pinCode || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="border p-2 rounded"
                    />
                </div>

                {/* House Type */}
                <select
                    name="address.houseType"
                    value={values.address?.houseType || ""}
                    onChange={handleChange}
                    className="border p-2 rounded max-w-xs"
                >
                    <option value="">Select House Type</option>
                    <option value="FLAT">FLAT</option>
                    <option value="VILLA">VILLA</option>
                    <option value="BUNGALOW">BUNGALOW</option>
                </select>

                {/* Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t">
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="px-5 py-2 border rounded-md"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="px-5 py-2 bg-primary text-white rounded-md"
                    >
                        Save Customer
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SetAddress;
