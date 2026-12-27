import React from "react";
import {
    CalendarDays,
    Users,
    Clock,
    CheckCircle
} from "lucide-react";

function AdminStatsCards() {
    const stats = [
        {
            title: "Total Bookings",
            value: "48",
            description: "All appointments",
            icon: CalendarDays,
        },
        {
            title: "Total Customers",
            value: "32",
            description: "Registered customers",
            icon: Users,
        },
        {
            title: "Pending Bookings",
            value: "08",
            description: "Waiting for approval",
            icon: Clock,
        },
        {
            title: "Completed",
            value: "25",
            description: "Finished appointments",
            icon: CheckCircle,
        },
    ];

    return (
        <section className="mb-10">

            <div className="mb-6">
                <p className="text-xs uppercase tracking-[3px] text-[#a8895c] mb-2">
                    Studio Statistics
                </p>

                <h2 className="text-2xl font-serif text-[#49382e]">
                    Overview Statistics
                </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="bg-white p-6 rounded-xl shadow-sm border border-[#eee5dc] hover:shadow-md transition"
                        >
                            <div className="flex items-center justify-between mb-5">

                                <div className="w-12 h-12 bg-[#f8f1e8] rounded-lg flex items-center justify-center">
                                    <Icon size={23} className="text-[#a8895c]" />
                                </div>

                                <span className="text-xs text-[#a8895c] uppercase tracking-wider">
                                    Studio Aksa
                                </span>

                            </div>

                            <h3 className="text-sm text-[#81746a]">
                                {stat.title}
                            </h3>

                            <p className="text-3xl font-serif text-[#49382e] mt-2">
                                {stat.value}
                            </p>

                            <p className="text-xs text-[#a89b90] mt-3">
                                {stat.description}
                            </p>

                        </div>
                    );
                })}

            </div>
        </section>
    );
}

export default AdminStatsCards;
