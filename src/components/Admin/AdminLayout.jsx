import React from "react";

function AdminLayout() {
    return (
        <div className="min-h-screen bg-[#f8f5ef] flex">

            <aside className="w-64 bg-[#49382e] text-white p-6 hidden md:block">
                <h2 className="text-2xl font-serif text-[#c5a477]">
                    Studio Aksa
                </h2>

                <p className="text-sm text-[#d4c7b8] mt-2">
                    Admin Dashboard
                </p>

                <div className="mt-10 space-y-4 text-sm">
                    <p>Dashboard</p>
                    <p>Bookings</p>
                    <p>Calendar</p>
                    <p>Settings</p>
                </div>
            </aside>

            <main className="flex-1">

                <header className="bg-white px-8 py-6 shadow-sm">
                    <h1 className="text-2xl font-serif text-[#49382e]">
                        Admin Panel
                    </h1>

                    <p className="text-sm text-[#81746a] mt-1">
                        Welcome to Studio Aksa administration
                    </p>
                </header>

                <section className="p-8">
                    <div className="bg-white rounded-xl p-8 shadow-sm">
                        <h2 className="text-xl font-serif text-[#49382e]">
                            Dashboard Overview
                        </h2>

                        <p className="text-[#81746a] mt-3">
                            Manage your salon appointments and daily activities.
                        </p>
                    </div>
                </section>

            </main>
        </div>
    );
}

export default AdminLayout;
