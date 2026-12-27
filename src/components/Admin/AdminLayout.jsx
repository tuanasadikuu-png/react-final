import React from "react";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import AdminOverview from "./AdminOverview";
function AdminLayout() {
    return (
        <div className="min-h-screen bg-[#f8f5ef] flex">

            <AdminSidebar />

            <main className="flex-1">

                <AdminHeader className="bg-white px-8 py-6 shadow-sm">
                    <h1 className="text-2xl font-serif text-[#49382e]">
                        Admin Panel
                    </h1>

                    <p className="text-sm text-[#81746a] mt-1">
                        Welcome to Studio Aksa administration
                    </p>
                </AdminHeader>

                <AdminOverview className="p-8">
                    <div className="bg-white rounded-xl p-8 shadow-sm">
                        <h2 className="text-xl font-serif text-[#49382e]">
                            Dashboard Overview
                        </h2>

                        <p className="text-[#81746a] mt-3">
                            Manage your salon appointments and daily activities.
                        </p>
                    </div>
                </AdminOverview>

            </main>
        </div>
    );
}

export default AdminLayout;
