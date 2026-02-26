import React, { useState } from 'react'
import Title from '../../components/owner/Title'
// import { assets } from '../../assets/assets'
import { useFormik } from "formik";
import { useNavigate } from 'react-router-dom';
import { CarValidationRule } from '../../Validation/CarValidation'
import { authFetch } from "../../Util/carFetch";


const AddCar = () => {

  const currency = import.meta.env.VITE_CURRENCY

  const [image, setImage] = useState(null)


  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      brand: "",
      model: "",
      numberPlate: "",
      seatingCapacity: "",
      location: "",
      category: "",
      fuelType: "",
      description: "",
      image: "",
      pricePerDat: ""
    },

    // validationSchema: CarValidationRule,

    onSubmit: async (values) => {
      console.log("✅ SUBMIT CALLED", values);
      try {

        if (!image) {
          alert("Please select image");
          return;
        }

        const formData = new FormData();

        // ✅ send full car object as JSON
        formData.append(
          "car",
          new Blob([JSON.stringify({
            brand: values.brand,
            model: values.model,
            numberPlate: values.numberPlate,
            seatingCapacity: values.seatingCapacity,
            fuelType: values.fuelType,
            location: values.location,
            category: values.category,
            description: values.description,
            pricePerDay: values.pricePerDay,
            status: values.status
          })], { type: "application/json" })
        );

        // ✅ send image separately
        formData.append("imageFile", image);

        const response = await authFetch("/add-car", {
          method: "POST",
          body: formData
        });

        if (!response.ok) {
          const err = await response.text();
          alert(err);
          return;
        }

        alert("Car added successfully");
        navigate("/owner/car-dashboard");

      } catch (error) {
        console.error(error);
      }
    }


  });


  const onSubmitHandler = async (e) => {
    e.preventDefault()
  }

  return (
    <div className='px-4 py-10 md:px-10 flex-1'>
      <Title title="Add New Car"
        subTitle='Fill in details to list a new car for booking, including pricing, availability, and car specifications.'
      />

      <form onSubmit={formik.handleSubmit} className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Brand */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Brand</label>
            <input
              type="text"
              name="brand"
              value={formik.values.brand}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="mt-1 w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
            />
            {formik.touched.brand && formik.errors.brand && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.brand}</p>
            )}
          </div>

          {/* Model */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Model</label>
            <input
              type="text"
              name="model"
              value={formik.values.model}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="mt-1 w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
            />
            {formik.touched.model && formik.errors.model && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.model}</p>
            )}
          </div>

          {/* Number Plate */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Number Plate</label>
            <input
              type="text"
              name="numberPlate"
              value={formik.values.numberPlate}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="mt-1 w-full px-3 py-2 border rounded-md uppercase outline-none focus:ring-2 focus:ring-primary"
            />
            {formik.touched.numberPlate && formik.errors.numberPlate && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.numberPlate}</p>
            )}
          </div>

          {/* Seating Capacity */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Seating Capacity</label>
            <input
              type="number"
              name="seatingCapacity"
              value={formik.values.seatingCapacity}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="mt-1 w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
            />
            {formik.touched.seatingCapacity && formik.errors.seatingCapacity && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.seatingCapacity}</p>
            )}
          </div>

          {/* Fuel Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Fuel Type</label>
            <select
              name="fuelType"
              value={formik.values.fuelType}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="mt-1 w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select fuel type</option>
              <option value="PETROL">PETROL</option>
              <option value="DIESEL">DIESEL</option>
              <option value="ELECTRIC">ELECTRIC</option>
              <option value="CNG">CNG</option>
            </select>
            {formik.touched.fuelType && formik.errors.fuelType && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.fuelType}</p>
            )}
          </div>

          {/* Price Per Day */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Price Per Day</label>
            <input
              type="number"
              name="pricePerDat"
              value={formik.values.pricePerDat}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="mt-1 w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
            />
            {formik.touched.pricePerDat && formik.errors.pricePerDat && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.pricePerDat}</p>
            )}
          </div>

          {/* Image URL */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">
              Car Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                setImage(file);                 // ✅ store in state
                console.log("Selected image:", file);
              }}
              className="mt-1 w-full px-3 py-2 border rounded-md outline-none
               focus:ring-2 focus:ring-primary"
            />

            {/* Optional preview */}
            {image && (
              <p className="text-sm text-green-600 mt-1">
                Selected: {image.name}
              </p>
            )}
          </div>



          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Location</label>
            <select
              name="location"
              value={formik.values.location}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="mt-1 w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select Location</option>
              <option value="MUMBAI">Mumbai</option>
              <option value="PUNE">Pune</option>
              <option value="DELHI">Delhi</option>
              <option value="BENGALURU">Bengaluru</option>
              <option value="HYDERABAD">Hyderabad</option>
              <option value="CHENNAI">Chennai</option>
            </select>

            {formik.touched.location && formik.errors.location && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.location}</p>
            )}
          </div>





          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <select
              name="category"
              value={formik.values.category}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="mt-1 w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select Category</option>
              <option value="HATCHBACK">HATCHBACK</option>
              <option value="SEDAN">SEDAN</option>
              <option value="SUV">SUV</option>
              <option value="MUV">MUV</option>
              <option value="LUXURY">LUXURY</option>

            </select>

            {formik.touched.category && formik.errors.category && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.category}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <select
              name="status"
              value={formik.values.status}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="mt-1 w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select Status</option>
              <option value="AVAILABLE">AVAILABLE</option>
              <option value="UNAVAILABLE">UNAVAILABLE</option>

            </select>
            {formik.touched.status && formik.errors.status && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.status}</p>
            )}
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              rows="3"
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="mt-1 w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
            />
            {formik.touched.description && formik.errors.description && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.description}</p>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-4 border-t">
          <button
            type="submit"
            className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
          >
            Add Car
          </button>
        </div>
      </form>


    </div>
  )
}

export default AddCar
