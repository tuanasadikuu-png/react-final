import React, { useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";

function AdminCalendar() {
    const [currentDate, setCurrentDate] = useState(new Date(2026, 11, 28));
    const [selectedDate, setSelectedDate] = useState(28);

    const bookings = [
        {
            id: 1,
            name: "Emma Wilson",
            service: "Professional Makeup",
            date: 28,
            time: "10:00 AM",
            status: "Pending",
        },
        {
            id: 2,
            name: "Sophia Brown",
            service: "Hairstyle",
            date: 29,
            time: "12:00 PM",
            status: "Accepted",
        },
        {
            id: 3,
            name: "Olivia Smith",
            service: "Nails",
            date: 30,
            time: "02:00 PM",
            status: "Completed",
        },
        {
            id: 4,
            name: "Mia Johnson",
            service: "Face Treatment",
            date: 31,
            time: "11:00 AM",
            status: "Pending",
        },
    ];

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startingDay = (firstDay + 6) % 7;

    const monthName = currentDate.toLocaleString("en-US", {
        month: "long",
    });

    const previousMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
        setSelectedDate(null);
    };

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
        setSelectedDate(null);
    };

    const selectedBookings = bookings.filter(
        (booking) =>
            booking.date === selectedDate &&
            month === 11 &&
            year === 2026
    );

    const statusColors = {
        Pending: "bg-amber-100 text-amber-700",
        Accepted: "bg-green-100 text-green-700",
        Completed: "bg-blue-100 text-blue-700",
        Rejected: "bg-red-100 text-red-700",
    };

    return (
        <div className="p-6 md:p-8">
            <div className="max-w-7xl mx-auto">

                <div className="mb-8">
                    <p className="text-xs uppercase tracking-[3px] text-[#a8895c]">
                        Appointment Management
                    </p>
                    <h2 className="text-3xl font-serif text-[#49382e] mt-2">
                        Calendar
                    </h2>
                    <p className="text-sm text-[#81746a] mt-2">
                        Manage and view all salon appointments.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-5 md:p-8">

                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-serif text-[#49382e]">
                                {monthName} {year}
                            </h3>
                            <p className="text-sm text-[#81746a] mt-1">
                                Your monthly schedule
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={previousMonth}
                                className="p-2 rounded-lg border border-[#eee5dc] hover:bg-[#f8f5ef]"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <button
                                onClick={nextMonth}
                                className="p-2 rounded-lg border border-[#eee5dc] hover:bg-[#f8f5ef]"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-2 mb-3">
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                            (day) => (
                                <div
                                    key={day}
                                    className="text-center text-xs font-semibold text-[#a8895c] py-2"
                                >
                                    {day}
                                </div>
                            )
                        )}
                    </div>

                    <div className="grid grid-cols-7 gap-2">
                        {Array.from({ length: startingDay }).map((_, index) => (
                            <div key={`empty-${index}`} className="min-h-20" />
                        ))}

                        {Array.from({ length: daysInMonth }, (_, index) => {
                            const day = index + 1;
                            const dayBookings =
                                month === 11 && year === 2026
                                    ? bookings.filter((booking) => booking.date === day)
                                    : [];

                            return (
                                <button
                                    key={day}
                                    onClick={() => setSelectedDate(day)}
                                    className={`min-h-20 md:min-h-24 rounded-xl border p-2 text-left transition ${selectedDate === day
                                        ? "border-[#a8895c] bg-[#f8f5ef]"
                                        : "border-[#eee5dc] hover:bg-[#faf8f4]"
                                        }`}
                                >
                                    <span className="text-sm font-medium text-[#49382e]">
                                        {day}
                                    </span>

                                    <div className="mt-2 space-y-1">
                                        {dayBookings.map((booking) => (
                                            <div
                                                key={booking.id}
                                                className={`hidden md:block rounded px-1 py-1 text-[10px] truncate ${statusColors[booking.status]}`}
                                            >
                                                {booking.name}
                                            </div>
                                        ))}

                                        {dayBookings.length > 0 && (
                                            <div className="md:hidden w-2 h-2 rounded-full bg-[#a8895c]" />
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex flex-wrap gap-4 mt-8 pt-5 border-t border-[#eee5dc]">
                        {Object.entries(statusColors).map(([status, color]) => (
                            <div key={status} className="flex items-center gap-2">
                                <span className={`w-3 h-3 rounded-full ${color}`} />
                                <span className="text-xs text-[#81746a]">{status}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6 mt-8">
                    <div className="flex items-center gap-3 mb-6">
                        <CalendarDays className="text-[#a8895c]" size={22} />
                        <h3 className="text-xl font-serif text-[#49382e]">
                            Appointments for {selectedDate} {monthName}
                        </h3>
                    </div>

                    {selectedBookings.length > 0 ? (
                        <div className="space-y-4">
                            {selectedBookings.map((booking) => (
                                <div
                                    key={booking.id}
                                    className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl bg-[#f8f5ef]"
                                >
                                    <div>
                                        <h4 className="font-medium text-[#49382e]">
                                            {booking.name}
                                        </h4>
                                        <p className="text-sm text-[#81746a] mt-1">
                                            {booking.service} · {booking.time}
                                        </p>
                                    </div>

                                    <span
                                        className={`text-xs font-medium px-3 py-2 rounded-full w-fit ${statusColors[booking.status]}`}
                                    >
                                        {booking.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-[#81746a] bg-[#f8f5ef] p-5 rounded-xl">
                            No appointments scheduled for this date.
                        </p>
                    )}
                </div>

            </div>
        </div>
    );
}

export default AdminCalendar;
