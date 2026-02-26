import React, { useState, useEffect } from 'react'
import { assets, menuLinks } from '../assets/assets'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { jwtDecode } from "jwt-decode"

const Navbar = ({ setShowLogin }) => {

  const location = useLocation()
  const navigate = useNavigate()

  const [open, setOpen] = useState(false)
  const [username, setUsername] = useState(null)
  const [role, setRole] = useState(null)

  const token = localStorage.getItem("token")
  const isLoggedIn = !!token

  /* ===== Decode JWT ===== */
  useEffect(() => {

    if (token) {
      try {
        const decoded = jwtDecode(token)

        setUsername(decoded.sub)

        // ⭐ FIX
        setRole(decoded.roles || decoded.authorities)

      } catch (error) {
        console.error("Invalid token")
      }
    }

  }, [token])


  /* ===== Logout ===== */
  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("isLoggedIn")

    alert("Logged out successfully 👋")

    navigate("/")
    window.location.reload()
  }

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-borderColor relative transition-all ${location.pathname === "/" && "bg-light"}`}
    >

      <Link to='/'>
        <motion.img
          whileHover={{ scale: 1.05 }}
          src={assets.logo}
          alt="logo"
          className='h-8'
        />
      </Link>

      <div className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 max-sm:border-t border-borderColor right-0 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 transition-all duration-300 z-50 
        ${location.pathname === "/" ? "bg-light" : "bg-white"}
        ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}
      `}>

        {menuLinks.map((link, index) => (
          <Link key={index} to={link.path}>
            {link.name}
          </Link>
        ))}

        {/* Search Box */}
        <div className='hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56'>
          <input
            type="text"
            className='py-1.5 w-full bg-transparent outline-none placeholder-gray-500'
            placeholder='Search Products'
          />
          <img src={assets.search_icon} alt="search" />
        </div>

        {/* Auth Section */}
        <div className='flex max-sm:flex-col items-start sm-items-center gap-6'>

          {/* ⭐ ADMIN ONLY DASHBOARD */}
          {role?.includes("ROLE_ADMIN") && (
            <button onClick={() => navigate('/owner')}>
              Dashboard
            </button>
          )}

          {/* ⭐ NORMAL USER */}
          {isLoggedIn && role !== "ROLE_ADMIN" && (
            <p className="font-medium">
              Hi, {username}
            </p>
          )}

          {/* ⭐ LOGIN / LOGOUT */}
          {isLoggedIn ? (
            <button
              onClick={logout}
              className='cursor-pointer px-8 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg'
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              className='cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull text-white rounded-lg'
            >
              Login
            </button>
          )}

        </div>
      </div>

      {/* Mobile Menu */}
      <button
        className='sm:hidden cursor-pointer'
        onClick={() => setOpen(!open)}
      >
        <img src={open ? assets.close_icon : assets.menu_icon} />
      </button>

    </motion.div>
  )
}

export default Navbar
