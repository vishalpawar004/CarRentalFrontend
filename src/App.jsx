import React, { useState } from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import CarDetails from './pages/CarDetails'
import Cars from './pages/Cars';
import MyBookings from './pages/MyBookings';
import Footer from './components/Footer';
import Layout from './pages/owner/Layout';
import Dashboard from './pages/owner/Dashboard';
import AddCar from './pages/owner/AddCar';
// import ManageCars from './pages/owner/ManageCars';
import ManageBooking from './pages/owner/ManageBooking';
import CustomerDashboard from './pages/owner/CustomerDashboard';
import Login from './components/Login';
import AddCustomer from './pages/owner/AddCustomer';
import CarDashboard from './pages/owner/CarDashboard';
import RentalDashboard from './pages/owner/RentalDashboard';
import AddRental from './pages/owner/AddRental';
import UpdateCustomer from './pages/owner/UpdateCustomer';
import UpdateCar from './pages/owner/UpdateCar';
import UpdateRental from './pages/owner/UpdateRental';
import  SetAddress  from './components/SetAddress';


const App = () => {

  const [showLogin, setShowLogin] = useState(false);
  const isOwnerPath = useLocation().pathname.startsWith('/owner')

  return (
    <>
      {showLogin && <Login setShowLogin={setShowLogin} />}
      {!isOwnerPath && <Navbar setShowLogin={setShowLogin} />}


      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/car-details/:id' element={<CarDetails />} />
        <Route path='/cars' element={<Cars />} />
        <Route path='/my-bookings' element={<MyBookings />} />
        <Route path='/setaddress' element={<SetAddress/>}/>


        <Route path='/owner' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='addcar' element={<AddCar />} />
          {/* <Route path='manage-cars' element={<ManageCars />} /> */}
          <Route path='manage-bookings' element={<ManageBooking />} />
          <Route path='customer' element={<CustomerDashboard />} />
          <Route path='addcustomer' element={<AddCustomer />} />
          <Route path="car-dashboard" element={<CarDashboard />} />
          <Route path="rental-dashboard" element={<RentalDashboard/>}/>
          <Route path='addrental' element={<AddRental/>} />
          <Route path='updatecustomer/:id' element={<UpdateCustomer/>} />
          <Route path='updatecar/:id' element={<UpdateCar/>}/>
          <Route path='updaterental/:id' element={<UpdateRental/>}/>
        </Route>
      </Routes>

      {!isOwnerPath && <Footer />}

    </>
  )
}

export default App
