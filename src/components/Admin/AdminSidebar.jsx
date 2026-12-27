import React from "react";
import { NavLink, Link } from "react-router-dom";
import {
    LayoutDashboard,
    CalendarDays,
    ClipboardList,
    Settings,
    Home,
    Users
} from "lucide-react";

function AdminSidebar() {
    const menuItems = [
        {
            title: "Dashboard",
            path: "/admin",
            icon: LayoutDashboard,
        },
        {
            title: "Bookings",
            path: "/admin/bookings",
            icon: ClipboardList,
        },
        {
            title: "Calendar",
            path: "/admin/calendar",
            icon: CalendarDays,
        },
        {
            title: "Customers",
            path: "/admin/customers",
            icon: Users,
        },
        {
            title: "Settings",
            path: "/admin/settings",
            icon: Settings,
        },
    ];

    return (
        <aside className="w-64 min-h-screen bg-[#49382e] text-white flex flex-col p-6">

            <div className="mb-12">
                <h2 className="text-3xl font-serif text-[#c5a477]">
                    Studio Aksa
                </h2>

                <p className="text-xs text-[#d4c7b8] mt-2 tracking-[3px] uppercase">
                    Admin Panel
                </p>
            </div>

            <nav className="flex-1 space-y-3">

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.title}
                            to={item.path}
                            end={item.path === "/admin"}
                            className={({ isActive }) =>
                                `flex items-center gap-4 p-3 rounded-lg transition ${isActive
                                    ? "bg-[#6a5142] text-[#e5c69a]"
                                    : "text-[#d4c7b8] hover:bg-[#6a5142] hover:text-white"
                                }`
                            }
                        >
                            <Icon size={20} />
                            <span>{item.title}</span>
                        </NavLink>
                    );
                })}

            </nav>

            <div className="border-t border-[#766456] pt-6">
                <Link
                    to="/"
                    className="flex items-center gap-4 p-3 text-[#d4c7b8] hover:text-white transition"
                >
                    <Home size={20} />
                    <span>Back to Website</span>
                </Link>
            </div>

        </aside>
    );
}

export default AdminSidebar;
