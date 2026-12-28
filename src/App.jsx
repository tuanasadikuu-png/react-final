import React from "react";
import { Routes, Route } from "react-router-dom";

// Website Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";


// Admin Components
import AdminLayout from "./components/Admin/AdminLayout";
import AdminOverview from "./components/Admin/AdminOverview";
import AdminDetails from "./components/Admin/AdminDetails";
import AdminCalendar from "./components/Admin/AdminCalendar";
import AdminBookingTable from "./components/Admin/AdminBookingTable"

// Admin Pages
import AdminLogin from "./pages/AdminLogin";

function App() {
  return (
    <Routes>
      {/* Website Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin Login */}
      <Route path="/admin-login" element={<AdminLogin />} />

      {/* Admin Dashboard Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminOverview />} />
        <Route path="booking-details" element={<AdminDetails />} />
        <Route path="calendar" element={<AdminCalendar />} />
        <Route path="bookings" element={<AdminBookingTable />} />
      </Route>

      {/* Not Found */}
      <Route
        path="*"
        element={
          <div className="min-h-screen flex items-center justify-center bg-[#f8f5ef]">
            <h1 className="text-3xl font-serif text-[#49382e]">
              404 - Page Not Found
            </h1>
          </div>
        }
      />
    </Routes>
  );
}

export default App;






