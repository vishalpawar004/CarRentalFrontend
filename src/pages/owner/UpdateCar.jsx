import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { authFetch } from "../../Util/authFetch";

const UpdateCar = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [car, setCar] = useState(null);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    // 🔹 Load car by ID
   useEffect(() => {
    const loadCar = async () => {
        try {
            const response = await authFetch(`/carSingle/${id}`);

            if (!response.ok) {
                throw new Error("Car not found");
            }

            const data = await response.json();
            setCar(data);

        } catch (error) {
            alert(error.message);
            navigate("/owner/car-dashboard");
        } finally {
            setLoading(false);
        }
    };

    loadCar();
}, [id, navigate]);

    // 🔹 Validation (Yup-style logic)
    const validateCar = () => {
          if (!car) return false;

    const temp = {};

        if (!car.brand?.trim()) temp.brand = "Brand is required";
        if (!car.model?.trim()) temp.model = "Model is required";
        if (!car.numberPlate?.trim())
            temp.numberPlate = "Number plate is required";

        if (!car.category)
            temp.category = "Category is required";

        if (!car.location)
            temp.location = "Location is required";

        if (!car.seatingCapacity || car.seatingCapacity <= 0)
            temp.seatingCapacity = "Seating capacity must be greater than 0";

        if (!car.fuelType)
            temp.fuelType = "Fuel type is required";

        if (!car.pricePerDat || car.pricePerDat <= 0)
            temp.pricePerDat = "Price must be greater than 0";

        if (!car.status)
            temp.status = "Status is required";

        if (!car.description?.trim())
            temp.description = "Description is required";
        else if (car.description.length > 300)
            temp.description = "Description too long (max 300 chars)";

        setErrors(temp);
        return Object.keys(temp).length === 0;
    };

    // 🔹 Update car
const updateCar = async () => {
    if (!validateCar()) return;

    setUpdating(true);

    try {
        const formData = new FormData();

        formData.append(
            "car",
            new Blob(
                [JSON.stringify({
                    brand: car.brand,
                    model: car.model,
                    numberPlate: car.numberPlate,
                    seatingCapacity: car.seatingCapacity,
                    category: car.category,
                    location: car.location,
                    description: car.description,
                    fuelType: car.fuelType,
                    pricePerDat: car.pricePerDat,
                    status: car.status
                })],
                { type: "application/json" }
            )
        );

        if (car.image instanceof File) {
            formData.append("imageFile", car.image);
        }

        const response = await authFetch(`/carUpdate/${id}`, {
            method: "PUT",
            body: formData
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        alert("Car updated successfully ✅");
        navigate("/owner/car-dashboard");

    } catch (error) {
        alert(error.message);
    } finally {
        setUpdating(false);
    }
};


    if (loading)
        return <p className="text-center mt-10">Loading...</p>;

    if (!car) return null;

    const inputClass = (field) =>
        `border rounded px-3 py-2 ${errors[field] ? "border-red-500" : ""
        }`;

    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-6">Update Car</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <input
                    className={inputClass("brand")}
                    placeholder="Brand"
                    value={car.brand || ""}
                    onChange={(e) =>
                        setCar({ ...car, brand: e.target.value })
                    }
                />
                {errors.brand && <p className="text-red-500 text-xs">{errors.brand}</p>}

                <input
                    className={inputClass("model")}
                    placeholder="Model"
                    value={car.model || ""}
                    onChange={(e) =>
                        setCar({ ...car, model: e.target.value })
                    }
                />
                {errors.model && <p className="text-red-500 text-xs">{errors.model}</p>}

                <input
                    className={inputClass("numberPlate")}
                    placeholder="Number Plate"
                    value={car.numberPlate || ""}
                    onChange={(e) =>
                        setCar({ ...car, numberPlate: e.target.value.toUpperCase() })
                    }
                />
                {errors.numberPlate && (
                    <p className="text-red-500 text-xs">{errors.numberPlate}</p>
                )}

                <select
                    className={inputClass("category")}
                    value={car.category || ""}
                    onChange={(e) =>
                        setCar({ ...car, category: e.target.value })
                    }
                >
                    <option value="">Select Category</option>
                    <option value="HATCHBACK">HATCHBACK</option>
                    <option value="SEDAN">SEDAN</option>
                    <option value="SUV">SUV</option>
                    <option value="MUV">MUV</option>
                    <option value="LUXURY">LUXURY</option>
                </select>
                {errors.category && (
                    <p className="text-red-500 text-xs">{errors.category}</p>
                )}

                <select
                    className={inputClass("location")}
                    value={car.location || ""}
                    onChange={(e) =>
                        setCar({ ...car, location: e.target.value })
                    }
                >
                    <option value="">Select Location</option>
                    <option value="MUMBAI">Mumbai</option>
                    <option value="PUNE">Pune</option>
                    <option value="DELHI">Delhi</option>
                    <option value="BENGALURU">Bengaluru</option>
                    <option value="HYDERABAD">Hyderabad</option>
                    <option value="CHENNAI">Chennai</option>
                </select>
                {errors.location && (
                    <p className="text-red-500 text-xs">{errors.location}</p>
                )}

                <input
                    type="number"
                    className={inputClass("seatingCapacity")}
                    placeholder="Seating Capacity"
                    value={car.seatingCapacity || ""}
                    onChange={(e) =>
                        setCar({ ...car, seatingCapacity: e.target.value })
                    }
                />
                {errors.seatingCapacity && (
                    <p className="text-red-500 text-xs">{errors.seatingCapacity}</p>
                )}

                <select
                    className={inputClass("fuelType")}
                    value={car.fuelType || ""}
                    onChange={(e) =>
                        setCar({ ...car, fuelType: e.target.value })
                    }
                >
                    <option value="">Fuel Type</option>
                    <option value="PETROL">PETROL</option>
                    <option value="DIESEL">DIESEL</option>
                    <option value="CNG">CNG</option>
                    <option value="ELECTRIC">ELECTRIC</option>
                </select>
                {errors.fuelType && (
                    <p className="text-red-500 text-xs">{errors.fuelType}</p>
                )}

                <input
                    type="number"
                    className={inputClass("pricePerDat")}
                    placeholder="Price Per Day"
                    value={car.pricePerDat || ""}
                    onChange={(e) =>
                        setCar({ ...car, pricePerDat: e.target.value })
                    }
                />
                {errors.pricePerDat && (
                    <p className="text-red-500 text-xs">{errors.pricePerDat}</p>
                )}

                <select
                    className={inputClass("status")}
                    value={car.status || ""}
                    onChange={(e) =>
                        setCar({ ...car, status: e.target.value })
                    }
                >
                    <option value="">Status</option>
                    <option value="AVAILABLE">AVAILABLE</option>
                    <option value="UNAVAILABLE">UNAVAILABLE</option>
                </select>
                {errors.status && (
                    <p className="text-red-500 text-xs">{errors.status}</p>
                )}
            </div>

            <textarea
                rows="3"
                className={inputClass("description") + " mt-4 w-full"}
                placeholder="Description"
                value={car.description || ""}
                onChange={(e) =>
                    setCar({ ...car, description: e.target.value })
                }
            />
            {errors.description && (
                <p className="text-red-500 text-xs">{errors.description}</p>
            )}

            <div className="mt-4">
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                        setCar({ ...car, image: e.target.files[0] })
                    }
                />

                {typeof car.image === "string" && car.image && (
                    <img
                        src={`http://localhost:8095/uploads/${car.image}`}
                        alt="Car"
                        className="mt-2 h-28 rounded"
                    />
                )}
            </div>

            <button
                onClick={updateCar}
                disabled={updating}
                className="mt-6 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            >
                {updating ? "Updating..." : "Update Car"}
            </button>
        </div>
    );
};

export default UpdateCar;
