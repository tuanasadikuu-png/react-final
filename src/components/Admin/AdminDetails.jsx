import React from "react";

import {
    ArrowLeft,
    CalendarDays,
    Clock,
    User,
    Mail,
    Phone,
    Scissors,
    MessageSquare,
} from "lucide-react";
import { Link } from "react-router-dom";
import AdminBookingStatus from "./AdminBookingStatus";

function AdminDetails() {
    const booking = {
        id: "#BK-001",
        name: "Emma Wilson",
        email: "emma@example.com",
        phone: "+383 44 123 456",
        service: "Professional Makeup",
        date: "28 December 2026",
        time: "10:00 AM",
        status: "Pending",
        message: "I would like a natural makeup look for a special event.",
    };

    return (
        <div className="min-h-screen bg-[#f8f5ef] p-6 md:p-8">

            <div className="max-w-5xl mx-auto"
            >

                <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 text-sm text-[#81746a] hover:text-[#a8895c] mb-6"
                >
                    <ArrowLeft size={18} />
                    Back to Dashboard
                </Link>

                <div className="mb-8">
                    <p className="text-xs uppercase tracking-[3px] text-[#a8895c]">
                        Booking Management
                    </p>

                    <h1 className="text-3xl font-serif text-[#49382e] mt-2">
                        Booking Details
                    </h1>

                    <p className="text-sm text-[#81746a] mt-2">
                        View complete information about this appointment.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#eee5dc] pb-6">
                        <div>
                            <p className="text-xs text-[#9a8d82]">Booking ID</p>
                            <h2 className="text-xl font-serif text-[#49382e] mt-1">
                                {booking.id}
                            </h2>
                        </div>

                        <span className="w-fit bg-yellow-100 text-yellow-700 text-xs font-medium px-4 py-2 rounded-full">
                            {booking.status}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8">

                        <div>
                            <h3 className="text-lg font-serif text-[#49382e] mb-5">
                                Customer Information
                            </h3>

                            <div className="space-y-5">

                                <div className="flex items-center gap-3">
                                    <div className="bg-[#f8f5ef] p-3 rounded-lg">
                                        <User size={19} className="text-[#a8895c]" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-[#9a8d82]">Full Name</p>
                                        <p className="text-sm text-[#49382e] font-medium">
                                            {booking.name}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="bg-[#f8f5ef] p-3 rounded-lg">
                                        <Mail size={19} className="text-[#a8895c]" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-[#9a8d82]">Email Address</p>
                                        <p className="text-sm text-[#49382e] font-medium">
                                            {booking.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="bg-[#f8f5ef] p-3 rounded-lg">
                                        <Phone size={19} className="text-[#a8895c]" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-[#9a8d82]">Phone Number</p>
                                        <p className="text-sm text-[#49382e] font-medium">
                                            {booking.phone}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-serif text-[#49382e] mb-5">
                                Appointment Information
                            </h3>

                            <div className="space-y-5">

                                <div className="flex items-center gap-3">
                                    <div className="bg-[#f8f5ef] p-3 rounded-lg">
                                        <Scissors size={19} className="text-[#a8895c]" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-[#9a8d82]">Selected Service</p>
                                        <p className="text-sm text-[#49382e] font-medium">
                                            {booking.service}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="bg-[#f8f5ef] p-3 rounded-lg">
                                        <CalendarDays size={19} className="text-[#a8895c]" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-[#9a8d82]">Appointment Date</p>
                                        <p className="text-sm text-[#49382e] font-medium">
                                            {booking.date}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="bg-[#f8f5ef] p-3 rounded-lg">
                                        <Clock size={19} className="text-[#a8895c]" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-[#9a8d82]">Appointment Time</p>
                                        <p className="text-sm text-[#49382e] font-medium">
                                            {booking.time}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                    <div className="border-t border-[#eee5dc] pt-6">
                        <div className="flex items-center gap-2 mb-3">
                            <MessageSquare size={18} className="text-[#a8895c]" />
                            <h3 className="text-lg font-serif text-[#49382e]">
                                Customer Message
                            </h3>
                        </div>

                        <p className="text-sm text-[#81746a] bg-[#faf8f4] rounded-xl p-4 leading-6">
                            {booking.message}
                        </p>
                    </div>

                </div>
                <AdminBookingStatus />
            </div>
        </div>
    );
}

export default AdminDetails;
