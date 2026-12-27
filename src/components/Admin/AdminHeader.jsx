import React from "react";
import { Bell, Search, ChevronDown } from "lucide-react";

function AdminHeader() {
    return (
        <header className="bg-white px-8 py-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5">

            <div>
                <p className="text-xs uppercase tracking-[3px] text-[#a8895c]">
                    Welcome Back
                </p>

                <h1 className="text-2xl font-serif text-[#49382e] mt-2">
                    Admin Dashboard
                </h1>

                <p className="text-sm text-[#81746a] mt-1">
                    Manage your salon activities and appointments.
                </p>
            </div>

            <div className="flex items-center gap-5">

                <div className="hidden md:flex items-center bg-[#f8f5ef] px-4 py-3 rounded-lg">
                    <Search size={18} className="text-[#a8895c]" />

                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-transparent outline-none ml-3 w-32 text-sm"
                    />
                </div>

                <button className="relative text-[#49382e] hover:text-[#a8895c]">
                    <Bell size={22} />

                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#c5a477] rounded-full"></span>
                </button>

                <div className="flex items-center gap-3 border-l border-[#eee5dc] pl-5">

                    <div className="w-11 h-11 rounded-full bg-[#49382e] text-[#e5c69a] flex items-center justify-center font-serif text-lg">
                        A
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-sm font-medium text-[#49382e]">
                            Administrator
                        </p>

                        <p className="text-xs text-[#81746a]">
                            Studio Aksa
                        </p>
                    </div>

                    <ChevronDown size={17} className="text-[#81746a]" />

                </div>

            </div>
        </header>
    );
}

export default AdminHeader;
