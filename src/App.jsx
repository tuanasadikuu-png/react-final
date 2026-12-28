import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Website Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NavBar from "./components/NavBar";


// Admin Components
import AdminLayout from "./components/Admin/AdminLayout";
import AdminOverview from "./components/Admin/AdminOverview";
import AdminDetails from "./components/Admin/AdminDetails";
import AdminCalendar from "./components/Admin/AdminCalendar";
import AdminBookingTable from "./components/Admin/AdminBookingTable"
import AdminCustomers from "./components/Admin/AdminCustomers"
import AdminSettings from "./components/Admin/AdminSettings"
// Admin Pages
import AdminLogin from "./pages/AdminLogin";
function AdminProtectedRoute({ children }) {
  const isAdmin = sessionStorage.getItem("isAdmin") === "true";

  if (!isAdmin) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}

function App() {
  return (
    <Routes>

      <Route path="/" element={<><NavBar /><Home /></>} />
      <Route path="/about" element={<><NavBar /><About /></>} />
      <Route path="/services" element={<><NavBar /><Services /></>} />
      <Route path="/gallery" element={<><NavBar /><Gallery /></>} />
      <Route path="/booking" element={<><NavBar /><Booking /></>} />
      <Route path="/contact" element={<><NavBar /><Contact /></>} />
      <Route path="/login" element={<><NavBar /><Login /></>} />
      <Route path="/register" element={<><NavBar /><Register /></>} />



      <Route path="/admin-login" element={<AdminLogin />} />

      <Route path="/admin" element={<AdminProtectedRoute><AdminLayout /></AdminProtectedRoute>}>
        <Route index element={<AdminOverview />} />
        <Route path="booking-details" element={<AdminDetails />} />
        <Route path="calendar" element={<AdminCalendar />} />
        <Route path="bookings" element={<AdminBookingTable />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>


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






