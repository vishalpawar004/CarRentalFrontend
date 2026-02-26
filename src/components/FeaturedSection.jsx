import React, { useEffect, useState } from "react";
import Title from "./Title";
import { assets } from "../assets/assets";
import CarCard from "./CarCard";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { authFetch } from "../Util/carFetch";

const FeaturedSection = ({ locationFilter }) => {
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);

  useEffect(() => {
    loadCars();
  }, []);

  const loadCars = async () => {
    try {
      const response = await authFetch("/All-cars");

      if (Array.isArray(response)) {
        setCars(response);
      } else if (Array.isArray(response.data)) {
        setCars(response.data);
      } else {
        setCars([]);
      }
    } catch (error) {
      console.error(error);
      setCars([]);
    }
  };

  /* FILTER BY LOCATION */
  const filteredCars = locationFilter
    ? cars.filter(
        (car) =>
          car.location?.toLowerCase() === locationFilter.toLowerCase()
      )
    : cars;

  return (
    <motion.div className="flex flex-col items-center py-24 px-6 md:px-16 lg:px-24 xl:px-32">
      <Title
        title="Featured Vehicles"
        subTitle="Explore our selection of premium vehicles available for your next adventure."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-18">
        {filteredCars.slice(0, 6).map((car) => (
          <CarCard key={car.carId} car={car} />
        ))}
      </div>

      <button
        onClick={() => {
          navigate("/cars");
          window.scrollTo(0, 0);
        }}
        className="flex items-center justify-center gap-2 px-6 py-2 border rounded-md mt-18"
      >
        Explore all cars <img src={assets.arrow_icon} alt="arrow" />
      </button>
    </motion.div>
  );
};

export default FeaturedSection;
