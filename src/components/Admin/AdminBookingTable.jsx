import React from "react";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";

const bookings = [
    {
        id: 1,
        name: "Emma Wilson",
        email: "emma@example.com",
        service: "Makeup",
        date: "28 Dec 2026",
        time: "10:00 AM",
        status: "Pending",
    },
    {
        id: 2,
        name: "Sophia Brown",
        email: "sophia@example.com",
        service: "Hairstyle",
        date: "29 Dec 2026",
        time: "12:00 PM",
        status: "Accepted",
    },
    {
        id: 3,
        name: "Olivia Smith",
        email: "olivia@example.com",
        service: "Nails",
        date: "30 Dec 2026",
        time: "02:00 PM",
        status: "Completed",
    },
    {
        id: 4,
        name: "Mia Johnson",
        email: "mia@example.com",
        service: "Face Treatment",
        date: "31 Dec 2026",
        time: "11:00 AM",
        status: "Pending",
    },
];

function AdminBookingsTable() {
    const getStatusStyle = (status) => {
        if (status === "Accepted") {
            return "bg-green-100 text-green-700";
        }

        if (status === "Completed") {
            return "bg-blue-100 text-blue-700";
        }

        return "bg-yellow-100 text-yellow-700";
    };

    return (
        <section className="bg-white rounded-2xl shadow-sm p-6 mt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <p className="text-xs uppercase tracking-[3px] text-[#a8895c]">
                        Appointments
                    </p>
                    <h2 className="text-2xl font-serif text-[#49382e] mt-2">
                        Recent Bookings
                    </h2>
                    <p className="text-sm text-[#81746a] mt-1">
                        Overview of recent salon appointments.
                    </p>
                </div>

                <button className="text-sm text-[#a8895c] hover:text-[#49382e] font-medium">
                    View All
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left">
                    <thead>
                        <tr className="border-b border-[#eee5dc] text-xs uppercase tracking-wider text-[#81746a]">
                            <th className="py-4 px-3 font-medium">Customer</th>
                            <th className="py-4 px-3 font-medium">Service</th>
                            <th className="py-4 px-3 font-medium">Date & Time</th>
                            <th className="py-4 px-3 font-medium">Status</th>
                            <th className="py-4 px-3 font-medium">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {bookings.map((booking) => (
                            <tr
                                key={booking.id}
                                className="border-b border-[#f2eee8] last:border-0 hover:bg-[#faf8f4] transition"
                            >
                                <td className="py-5 px-3">
                                    <p className="text-sm font-medium text-[#49382e]">
                                        {booking.name}
                                    </p>
                                    <p className="text-xs text-[#9a8d82] mt-1">
                                        {booking.email}
                                    </p>
                                </td>

                                <td className="py-5 px-3 text-sm text-[#66584e]">
                                    {booking.service}
                                </td>

                                <td className="py-5 px-3">
                                    <p className="text-sm text-[#49382e]">
                                        {booking.date}
                                    </p>
                                    <p className="text-xs text-[#9a8d82] mt-1">
                                        {booking.time}
                                    </p>
                                </td>

                                <td className="py-5 px-3">
                                    <span
                                        className={`text-xs font-medium px-3 py-1.5 rounded-full ${getStatusStyle(
                                            booking.status
                                        )}`}
                                    >
                                        {booking.status}
                                    </span>
                                </td>

                                <td className="py-5 px-3">
                                    <Link
                                        to="/admin/details"
                                        title="View Details"

                                        className="p-2 rounded-lg text-[#a8895c] hover:bg-[#f5efe6] transition"
                                    >
                                        <Eye size={18} />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default AdminBookingsTable;