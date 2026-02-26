import React, { useState } from "react";
import { assets, cityList } from "../assets/assets";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
const Hero = () => {
  const navigate = useNavigate();
const cityList = ["PUNE", "MUMBAI", "DELHI"];

  const [pickupLocation, setPickupLocation] = useState("");
  // const [pickupDate, setPickupDate] = useState("");
  // const [returnDate, setReturnDate] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (!pickupLocation) {
      alert("Please select location");
      return;
    }

    navigate("/cars", {
      state: {
        pickupLocation,
        // pickupDate,
        // returnDate,
      },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="h-screen flex flex-col items-center justify-center gap-14 bg-light text-center"
    >
      <motion.h1
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-4xl md:text-5xl font-semibold"
      >
        Luxury cars on Rent
      </motion.h1>

      <motion.form
        onSubmit={handleSearch}
        initial={{ scale: 0.95, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg md:rounded-full w-full max-w-80 md:max-w-200 bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.15)]"
      >
        {/* Pickup Location */}
        <div className="flex flex-col items-start gap-2">
          <select
            required
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
          >
            <option value="">Pickup Location</option>
            {cityList.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          <p className="px-1 text-sm text-gray-500">
            {pickupLocation || "Please select location"}
          </p>
        </div>

        {/* Pickup Date */}
        {/* <div className="flex flex-col items-start gap-2">
          <label>Pickup Date</label>
          <input
            type="date"
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            required
            className="text-sm text-gray-500"
          />
        </div> */}

        {/* Return Date */}
        {/* <div className="flex flex-col items-start gap-2">
          <label>Return Date</label>
          <input
            type="date"
            value={returnDate}
            min={pickupDate}
            onChange={(e) => setReturnDate(e.target.value)}
            required
            className="text-sm text-gray-500"
          />
        </div> */}

        {/* Search Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center gap-1 px-9 py-3 bg-primary text-white rounded-full cursor-pointer"
        >
          <img src={assets.search_icon} alt="search" className="brightness-300" />
          Search
        </motion.button>
      </motion.form>

      <motion.img
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        src={assets.main_car}
        alt="car"
        className="max-h-74"
      />
    </motion.div>
  );
};

export default Hero;
