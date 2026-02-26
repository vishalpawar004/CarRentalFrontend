import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Title from "../../components/owner/Title";
import { useFormik } from 'formik';
import { CustomerValidationRule } from "../../Validation/CustomerValidation.js"
import { authFetch } from "../../Util/authFetch";

const AddCustomer = () => {
    const navigate = useNavigate();

    const c1 = {
        name: "",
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
    };

    const {
        errors,
        values,
        touched,
        handleBlur,
        handleSubmit,
        handleChange,
    } = useFormik({
        initialValues: c1,
        validationSchema: CustomerValidationRule,
        onSubmit: (values) => {
            console.log(errors);
            // console.log(values);
            saveData(values)
        },
    });



    async function saveData(values) {

        try {

            // const token = localStorage.getItem("token");

            await authFetch("/add-Customer", {
                method: "POST",
                body: JSON.stringify(values)
            });

            alert("Customer saved successfully ✅");
            navigate("/owner/customer");

        } catch (error) {
            console.error(error);
            alert("Error saving customer");
        }


    }


    return (
        <div className="px-4 py-10 md:px-10 flex-1">
            <Title
                title="Add Customer"
                subTitle="Fill in customer details including contact information and address."
            />

            <form
            onSubmit={handleSubmit}
                className="flex flex-col gap-6 text-gray-600 text-sm mt-6 max-w-3xl bg-white p-6 rounded-lg border shadow-sm"
            >
                {/* Customer Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            
                            className="px-3 py-2 mt-1 border rounded-md outline-none"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.name}
                        /> {touched.name && errors.name && (
                            <small className="text-danger">{errors.name}</small>
                        )}
                    </div>

                    <div className="flex flex-col">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            
                            className="px-3 py-2 mt-1 border rounded-md outline-none"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}

                        /> {touched.email && errors.email && (
                            <small className="text-danger">{errors.email}</small>
                        )}
                    </div>

                    <div className="flex flex-col">
                        <label>Phone</label>
                        <input
                            type="text"
                            name="phone"
                            placeholder="Phone"
                            
                            className="px-3 py-2 mt-1 border rounded-md outline-none"
                            value={values.phone}
                            onBlur={handleBlur}
                            onChange={handleChange}
                        />{touched.phone && errors.phone && (
                            <small className="text-danger">{errors.phone}</small>
                        )}
                    </div>

                    <div className="flex flex-col">
                        <label>License Number</label>
                        <input
                            type="text"
                            name="licenseNumber"
                            placeholder="Licencse Number"
                            
                            className="px-3 py-2 mt-1 border rounded-md outline-none"

                            value={values.licenseNumber}
                            onChange={handleChange}
                            onBlur={handleBlur}
                        />{touched.licenseNumber && errors.licenseNumber && (
                            <small className="text-danger">{errors.licenseNumber}</small>
                        )}
                    </div>
                </div>

                {/* Address */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex flex-col">
                        <label>House No</label>
                        <input
                            type="text"
                            name="address.houseNumber"
                            placeholder="House Number"
                            className="px-3 py-2 mt-1 border rounded-md outline-none"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.address.houseNumber}

                        />{touched.address?.houseNumber && errors.address?.houseNumber && (
                            <small className="text-danger">{errors.address.houseNumber}</small>
                        )}
                    </div>

                    <div className="flex flex-col">
                        <label>City</label>
                        <input
                            type="text"
                            name="address.city"
                            placeholder="City"
                            className="px-3 py-2 mt-1 border rounded-md outline-none"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.address.city}
                        /> {touched.address?.city && errors.address?.city && (
                            <small className="text-danger">{errors.address.city}</small>
                        )}
                    </div>

                    <div className="flex flex-col">
                        <label>Street</label>
                        <input
                            type="text"
                            name="address.street"
                            placeholder="Street"
                            className="px-3 py-2 mt-1 border rounded-md outline-none"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.address.street}
                        />{touched.address?.street && errors.address?.street && (
                            <small className="text-danger">{errors.address.street}</small>
                        )}
                    </div>



                    <div className="flex flex-col">
                        <label>Pincode</label>
                        <input
                            type="text"
                            name="address.pinCode"
                            placeholder="Pin Code"
                            className="px-3 py-2 mt-1 border rounded-md outline-none"
                            onBlur={handleBlur}
                            onChange={handleChange}

                            value={values.address.pinCode}
                        />
                        {touched.address?.pinCode && errors.address?.pinCode && (
                            <small className="text-danger">{errors.address.pinCode}</small>
                        )}
                    </div>
                </div>


                <div className="flex flex-col max-w-xs">
                    <label className="text-sm text-gray-600">House Type</label>

                    <select
                        name="address.houseType"
                        className="px-3 py-2 mt-1 border rounded-md outline-none focus:ring-2 focus:ring-blue-400"
                        value={values.address.houseType}
                        onChange={handleChange}
                    >
                        <option value="">Select the House Type</option>
                        <option value="FLAT">FLAT</option>
                        <option value="VILLA">VILLA</option>
                        <option value="BUNGALOW">BUNGALOW</option>
                    </select>
                </div>


                {/* Status */}
                <div className="flex flex-col max-w-xs">
                    <label>Status</label>
                    <select
                        name="status"
                        className="px-3 py-2 mt-1 border rounded-md outline-none"
                        value={values.status}
                        onChange={handleChange}
                    >
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="INACTIVE">INACTIVE</option>
                    </select>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t">
                    <button
                        type="button"
                        onClick={() => navigate("/owner/customer")}
                        className="px-5 py-2 border rounded-md hover:bg-gray-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="px-5 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
                    >
                        Save Customer
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddCustomer;
