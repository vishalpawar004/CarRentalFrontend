import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import Loader from "../components/Loader";
import { motion } from "motion/react";
import { authFetch } from "../Util/carFetch";

const IMAGE_BASE_URL = "http://localhost:8095/uploads";

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pickupLocation, setPickupLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const currency = import.meta.env.VITE_CURRENCY || "₹";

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
  /* ================= LOAD SINGLE CAR ================= */
  useEffect(() => {
    const loadCar = async () => {
      try {
        setLoading(true);

        const data = await authFetch(`/carSingle/${id}`);

        if (!data) {
          throw new Error("Car not found");
        }

        setCar(data);
      } catch (err) {
        console.error("Error loading car:", err);
        setError("Failed to load car details");
      } finally {
        setLoading(false);
      }
    };

    loadCar();
  }, [id]);

  const getImageUrl = () => {
    if (!car?.image) return "/car-placeholder.png";
    return `${IMAGE_BASE_URL}/${car.image.replace(/^uploads\//, "")}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (new Date(returnDate) <= new Date(pickupDate)) {
      alert("Return date must be after pickup date");
      return;
    }
    if (!token) {
      alert("Please login to book a car");
      navigate("/");
      return;
    }

    const customersId = localStorage.getItem("customersId");
    try {
      const payload = {
        carId: car.carId,
        customersId: Number(customersId),
        rentalDate: pickupDate,
        returnDate: returnDate,
        pickupLocation: pickupLocation,
      };

      await authFetch("/add-rental", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      alert("Rental booked successfully!");
      navigate("/my-bookings");

    } catch (error) {
      console.error("Add rental error:", error);
      alert("Booking failed");
    }
  };


  if (loading) return <Loader />;
  if (error) return <p className="text-center mt-20 text-red-500">{error}</p>;
  if (!car) return <p className="text-center mt-20">Car not found</p>;

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-16">

      {/* BACK */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 text-gray-500 cursor-pointer"
      >
        <img
          src={assets.arrow_icon}
          alt="back"
          className="rotate-180 opacity-65"
        />
        Back to all cars
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <motion.img
            src={getImageUrl()}
            alt="car"
            onError={(e) => (e.currentTarget.src = "/car-placeholder.png")}
            className="w-full md:max-h-[420px] object-cover rounded-xl mb-6 shadow-md"
          />

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold">
                {car.brand} {car.model}
              </h1>
              <p className="text-gray-500 text-lg">
                {car.category} • {car.year}
              </p>
            </div>

            <hr />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: assets.users_icon, text: `${car.seatingCapacity} Seats` },
                { icon: assets.fuel_icon, text: car.fuelType },
                { icon: assets.car_icon, text: car.category },
                { icon: assets.location_icon, text: car.location },
              ].map(({ icon, text }) => (
                <div key={text} className="bg-light p-4 rounded-lg text-center">
                  <img src={icon} className="h-5 mx-auto mb-2" />
                  {text}
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-xl font-medium mb-2">Description</h2>
              <p className="text-gray-500">{car.description}</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE BOOKING */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="shadow-lg sticky top-18 rounded-xl p-6 space-y-6"
        >
          <p className="flex justify-between text-2xl font-semibold">
            {currency}
            {car.pricePerDat}
            <span className="text-sm text-gray-400">per day</span>
          </p>

          <div>
            <label>Pickup Date</label>
            <input
              type="date"
              required
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="border w-full px-3 py-2 rounded-lg"
            />
          </div>

          <div>
            <label>Return Date</label>
            <input
              type="date"
              required
              value={returnDate}
              min={pickupDate}   // prevents selecting earlier date
              onChange={(e) => setReturnDate(e.target.value)}
              className="border w-full px-3 py-2 rounded-lg"
            />
          </div>
          <div>
            <label>PickUp Location</label>
            <select
              required
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="border w-full px-3 py-2 rounded-lg"
            >
              <option value="">Select location</option>

              {puneLocations.map((location, index) => (
                <option key={index} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>
          {car?.status?.toUpperCase() === "AVAILABLE" ? (
            <button className="w-full bg-primary text-white py-3 rounded-xl">
              Book Now
            </button>
          ) : (
            <button
              disabled
              className="w-full bg-gray-400 text-white py-3 rounded-xl cursor-not-allowed"
            >
              Unavailable
            </button>
          )}
        </motion.form>


      </div>
    </div>
  );
};

export default CarDetails;
