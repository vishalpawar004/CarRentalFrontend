import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { assets, dummyUserData } from "../../assets/assets";

const Sidebar = () => {
  // user state (DO NOT mutate imported data)
  const [user, setUser] = useState(dummyUserData);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  // menu items
  const menu = [ 
  
    { to: "customer", icon: "bi bi-people", label: "Customers" },
    { to: "car-dashboard", icon: "fa-solid fa-car", label: "Car" },
    // { to: "rental", icon: "bi bi-calendar-range", label: "Rental" },
    
    { to: "rental-dashboard", icon: "bi bi-calendar-range", label: "Rental" },
   
   
    // { to: "payments", icon: "bi bi-credit-card", label: "Payments" },
  ];

  // preview image
  useEffect(() => {
    if (!image) return;

    const objectUrl = URL.createObjectURL(image);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  // save image
  const updateImage = () => {
    setUser((prev) => ({
      ...prev,
      image: preview,
    }));
    setImage(null);
    setPreview(null);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center pt-8 w-60 border-r border-gray-200 text-sm bg-white">
      
      {/* Profile Image */}
      <div className="group relative">
        <label htmlFor="image">
          <img
            src={
              preview ||
              user?.image ||
              "https://static.thenounproject.com/png/4154438-200.png"
            }
            alt="User Profile"
            className="h-14 w-14 rounded-full object-cover mx-auto cursor-pointer"
          />

          <input
            type="file"
            id="image"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />

          {/* Hover Edit */}
          <div className="absolute inset-0 hidden group-hover:flex items-center justify-center bg-black/30 rounded-full cursor-pointer">
            <img src={assets.edit_icon} alt="Edit" />
          </div>
        </label>
      </div>

      {/* Save Button */}
      {image && (
        <button
          onClick={updateImage}
          className="mt-3 flex items-center gap-2 px-3 py-1 text-xs rounded bg-primary text-white hover:bg-primary/90"
        >
          Save
          <img src={assets.check_icon} width={14} alt="Save" />
        </button>
      )}

      {/* User Name */}
      <p className="mt-3 text-base font-medium">{user?.name}</p>

      {/* Menu */}
      <div className="w-full mt-6">
        {menu.map((item, index) => (
          <NavLink
            key={index}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-3 transition
              ${
                isActive
                  ? "bg-primary text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <i className={`${item.icon} text-lg`} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
