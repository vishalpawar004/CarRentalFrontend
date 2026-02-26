import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import Title from "../components/Title";
import CarCard from "../components/CarCard";
import { assets } from "../assets/assets";
import { authFetch } from "../Util/carFetch";
import { useLocation } from "react-router-dom";

const Cars = () => {
  const location = useLocation();
  const pickupLocation = location.state?.pickupLocation || "";

  const [cars, setCars] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCars();
  }, []);

  const loadCars = async () => {
    try {
      setLoading(true);
      const data = await authFetch("/All-cars");

      if (Array.isArray(data)) {
        setCars(data);
      } else {
        setCars([]);
      }
    } catch (error) {
      console.error("Error loading cars:", error);
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  /* SEARCH FILTER */
  const searchFilteredCars = cars.filter((car) =>
    `${car.brand} ${car.model} ${car.category} ${car.fuelType}`
      .toLowerCase()
      .includes(input.toLowerCase())
  );

  /* LOCATION FILTER */
  const filteredCars = pickupLocation
    ? searchFilteredCars.filter(
        (car) =>
          car.location?.toLowerCase() === pickupLocation.toLowerCase()
      )
    : searchFilteredCars;

  return (
    <div>
      <motion.div className="flex flex-col items-center py-20 bg-light max-md:px-4">
        <Title
          title="Available Cars"
          subTitle="Browse our selection of premium vehicles"
        />

        <div className="flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow">
          <img src={assets.search_icon} className="w-4.5 h-4.5 mr-2" />

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search by make, model, or feature"
            className="w-full outline-none text-gray-500"
          />
        </div>
      </motion.div>

      <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-10">
        <p className="text-gray-500 mb-4">
          {loading ? "Loading cars..." : `Showing ${filteredCars.length} cars`}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {!loading &&
            filteredCars.map((car) => (
              <CarCard key={car.carId} car={car} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default Cars;
