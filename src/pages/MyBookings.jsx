import React, { useEffect, useState } from 'react'
import { assets, dummyMyBookingsData } from '../assets/assets'
import Title from '../components/Title'
import { motion } from 'motion/react'
import { authFetch } from "../Util/authFetch"


const MyBookings = () => {

  const [bookings, setBookings] = useState([])
  const currency = import.meta.env.VITE_CURRENCY
  const IMAGE_URL = "http://localhost:8095/uploads/";
  const statusStyles = {
    BOOKED: "bg-blue-100 text-blue-700",
    PENDING: "bg-red-100 text-red-700",
    ONGOING: "bg-indigo-100 text-indigo-700",
    COMPLETED: "bg-green-100 text-green-700",
    CANCELLED: "bg-gray-200 text-gray-600",
  };
  const fetchMyBookings = async () => {
    try {
      const response = await authFetch("/my-bookings");

      const text = await response.text();
      const data = text ? JSON.parse(text) : [];
      console.log(data);
      setBookings(data);
    } catch (error) {
      console.error("Rental Load Error:", error);
    }
  }



  useEffect(() => {
    fetchMyBookings()
  }, [])

  return (
    <div>
      {bookings.map((booking, index) => (

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          key={booking.rentalId || index}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6 border border-borderColor rounded-lg mt-5 first:mt-12"
        >
          {/* Car Image + Info */}
          <div className="md:col-span-1">
            <div className="rounded-md overflow-hidden mb-3">


              {booking.cars?.[0]?.image ? (
                <img
                  src={`${IMAGE_URL}${booking.cars[0].image}`}
                  alt="car"
                  className="w-full h-auto aspect-video object-cover"
                />
              ) : (
                <div className="text-gray-400 text-xs">No Image</div>
              )}


            </div>

            <p className="text-lg font-medium mt-2">
              {booking.car?.brand} {booking.car?.model}
            </p>

            <p>
              {/* {booking.car?.year} • {booking.car?.category} • */}
              {/* {booking.pickupLocation} */}
            </p>
          </div>

          {/* Booking Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <p className="px-3 py-1.5 bg-light rounded">
                Booking #{index + 1}
              </p>

              <p
                className={`px-3 py-1 text-xs rounded-full ${statusStyles[booking.status] || "bg-gray-100 text-gray-600"
                  }`}
              >
                {booking.status}
              </p>

            </div>

            <div className="flex items-start gap-2 mt-3">
              <img
                src={assets.calendar_icon_colored}
                alt=""
                className="w-4 h-4 mt-1"
              />
              <div>
                <p>Rental Period</p>
                <p>
                  {new Date(booking.rentalDate).toLocaleDateString()} To{" "}
                  {new Date(booking.returnDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 mt-3">
              <img
                src={assets.location_icon_colored}
                alt=""
                className="w-4 h-4 mt-1"
              />
              <div>
                <p className="text-gray-500">Pick-up Location</p>
                <p>{booking.pickupLocation}</p>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="md:col-span-1 flex flex-col justify-between gap-6">
            <div className="text-sm text-gray-500 text-right">
              <p>Total Price</p>
              <h1 className="text-2xl font-semibold text-primary">
                {currency}
                {booking.totalBilling}
              </h1>
              <p>
                Booked on{" "}
                {booking.createdAt &&
                  new Date(booking.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>

  )
}

export default MyBookings
