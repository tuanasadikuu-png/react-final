

import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

function AdminLayout() {
    return (
        <div className="min-h-screen bg-[#f8f5ef] flex">

            {/* Sidebar */}
            <AdminSidebar />

            {/* Main Content */}
            <main className="flex-1 min-w-0">

                {/* Header */}
                <AdminHeader />

                {/* Pages */}
                <div className="p-4 md:p-8">
                    <Outlet />
                </div>

            </main>
        </div>
    );
}

export default AdminLayout;

