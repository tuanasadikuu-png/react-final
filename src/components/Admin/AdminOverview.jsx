import React from "react";
import AdminStatsCards from "./AdminStatsCards";
import AdminBookingTable from "./AdminBookingTable";
import {
    CalendarDays,
    ClipboardList,
    Users,
    ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

function AdminOverview() {
    return (
        <section className="p-8 bg-[#f8f5ef] min-h-screen">

            {/* Welcome Section */}
            <div className="bg-[#49382e] rounded-2xl p-10 text-white mb-10">

                <p className="text-[#c5a477] uppercase tracking-[3px] text-xs mb-4">
                    Studio Aksa Administration
                </p>

                <h2 className="text-3xl md:text-4xl font-serif mb-4">
                    Welcome to Your Dashboard
                </h2>

                <p className="text-[#d4c7b8] max-w-xl leading-7">
                    Manage your beauty studio, organize appointments
                    and keep everything running smoothly.
                </p>

                <Link
                    to="/admin/bookings"
                    className="inline-flex items-center gap-3 mt-7 bg-[#c5a477] text-white px-6 py-3 text-sm hover:bg-[#b18e62] transition"
                >
                    View Bookings
                    <ArrowRight size={18} />
                </Link>

            </div>
            <AdminStatsCards />
            <AdminBookingTable />
            {/* Quick Actions */}
            <div className="mb-8">
                <p className="text-[#a8895c] uppercase tracking-[3px] text-xs mb-3">
                    Quick Access
                </p>

                <h2 className="text-3xl font-serif text-[#49382e]">
                    Manage Your Studio
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Bookings */}
                <Link
                    to="/admin/bookings"
                    className="bg-white p-7 rounded-xl shadow-sm hover:shadow-md transition group"
                >
                    <div className="w-12 h-12 bg-[#f8f1e8] rounded-lg flex items-center justify-center mb-6">
                        <ClipboardList size={23} className="text-[#a8895c]" />
                    </div>

                    <h3 className="text-xl font-serif text-[#49382e] mb-3">
                        Bookings
                    </h3>

                    <p className="text-sm text-[#81746a] leading-6">
                        View and manage your customer appointments.
                    </p>

                    <div className="flex items-center gap-2 text-[#a8895c] mt-6 text-sm">
                        Manage Bookings
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                    </div>
                </Link>

                {/* Calendar */}
                <Link
                    to="/admin/calendar"
                    className="bg-white p-7 rounded-xl shadow-sm hover:shadow-md transition group"
                >
                    <div className="w-12 h-12 bg-[#f8f1e8] rounded-lg flex items-center justify-center mb-6">
                        <CalendarDays size={23} className="text-[#a8895c]" />
                    </div>

                    <h3 className="text-xl font-serif text-[#49382e] mb-3">
                        Calendar
                    </h3>

                    <p className="text-sm text-[#81746a] leading-6">
                        Organize and keep track of your appointments.
                    </p>

                    <div className="flex items-center gap-2 text-[#a8895c] mt-6 text-sm">
                        Open Calendar
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                    </div>
                </Link>

                {/* Customers */}
                <Link
                    to="/admin/customers"
                    className="bg-white p-7 rounded-xl shadow-sm hover:shadow-md transition group"
                >
                    <div className="w-12 h-12 bg-[#f8f1e8] rounded-lg flex items-center justify-center mb-6">
                        <Users size={23} className="text-[#a8895c]" />
                    </div>

                    <h3 className="text-xl font-serif text-[#49382e] mb-3">
                        Customers
                    </h3>

                    <p className="text-sm text-[#81746a] leading-6">
                        View and organize your customer information.
                    </p>

                    <div className="flex items-center gap-2 text-[#a8895c] mt-6 text-sm">
                        View Customers
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                    </div>
                </Link>

            </div>

        </section>
    );
}

export default AdminOverview;
