import React, { useState } from "react";
import { Search, Eye, Users } from "lucide-react";

function AdminCustomers() {
    const [search, setSearch] = useState("");
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const customers = [
        {
            id: 1,
            name: "Emma Wilson",
            email: "emma@example.com",
            phone: "+383 44 123 456",
            bookings: 5,
        },
        {
            id: 2,
            name: "Sophia Brown",
            email: "sophia@example.com",
            phone: "+383 45 234 567",
            bookings: 3,
        },
        {
            id: 3,
            name: "Olivia Smith",
            email: "olivia@example.com",
            phone: "+383 49 345 678",
            bookings: 7,
        },
        {
            id: 4,
            name: "Mia Johnson",
            email: "mia@example.com",
            phone: "+383 43 456 789",
            bookings: 2,
        },
        {
            id: 5,
            name: "Isabella Taylor",
            email: "isabella@example.com",
            phone: "+383 48 567 890",
            bookings: 4,
        },
    ];

    const filteredCustomers = customers.filter((customer) =>
        customer.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <div className="mb-8">
                <p className="text-xs uppercase tracking-[3px] text-[#a8895c]">
                    Studio Aksa
                </p>

                <h2 className="text-3xl font-serif text-[#49382e] mt-2">
                    Customers
                </h2>

                <p className="text-sm text-[#81746a] mt-2">
                    View and manage your salon customers.
                </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-5 md:p-7">

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
                    <div>
                        <h3 className="text-xl font-serif text-[#49382e]">
                            Customer List
                        </h3>
                        <p className="text-sm text-[#81746a] mt-1">
                            {filteredCustomers.length} customers found
                        </p>
                    </div>

                    <div className="flex items-center gap-3 bg-[#f8f5ef] px-4 py-3 rounded-xl w-full md:w-72">
                        <Search size={18} className="text-[#a8895c]" />

                        <input
                            type="text"
                            placeholder="Search customer..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-transparent outline-none text-sm w-full text-[#49382e]"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-[#eee5dc] text-xs uppercase tracking-wider text-[#a8895c]">
                                <th className="py-4 px-3">Customer</th>
                                <th className="py-4 px-3">Email</th>
                                <th className="py-4 px-3">Phone</th>
                                <th className="py-4 px-3">Bookings</th>
                                <th className="py-4 px-3 text-center">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredCustomers.map((customer) => (
                                <tr
                                    key={customer.id}
                                    className="border-b border-[#f0ebe4] hover:bg-[#fcfaf7] transition"
                                >
                                    <td className="py-5 px-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-[#f1e7d8] text-[#8e704b] flex items-center justify-center font-medium">
                                                {customer.name.charAt(0)}
                                            </div>

                                            <span className="text-sm font-medium text-[#49382e] whitespace-nowrap">
                                                {customer.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="py-5 px-3 text-sm text-[#81746a]">
                                        {customer.email}
                                    </td>

                                    <td className="py-5 px-3 text-sm text-[#81746a] whitespace-nowrap">
                                        {customer.phone}
                                    </td>

                                    <td className="py-5 px-3 text-sm text-[#49382e]">
                                        {customer.bookings}
                                    </td>

                                    <td className="py-5 px-3 text-center">
                                        <button
                                            onClick={() => setSelectedCustomer(customer)}
                                            className="inline-flex items-center gap-2 text-sm text-[#a8895c] hover:text-[#49382e] transition"
                                        >
                                            <Eye size={17} />
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredCustomers.length === 0 && (
                        <div className="text-center py-12">
                            <Users size={30} className="mx-auto text-[#c5b49f]" />
                            <p className="text-sm text-[#81746a] mt-3">
                                No customers found.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {selectedCustomer && (
                <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl p-7 w-full max-w-md shadow-xl">

                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-serif text-[#49382e]">
                                Customer Details
                            </h3>

                            <button
                                onClick={() => setSelectedCustomer(null)}
                                className="text-[#81746a] hover:text-[#49382e] text-xl"
                            >
                                ×
                            </button>
                        </div>

                        <div className="w-16 h-16 rounded-full bg-[#f1e7d8] text-[#8e704b] flex items-center justify-center text-2xl font-medium mb-5">
                            {selectedCustomer.name.charAt(0)}
                        </div>

                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-[#a8895c]">Full Name</p>
                                <p className="text-sm text-[#49382e] mt-1">
                                    {selectedCustomer.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-[#a8895c]">Email Address</p>
                                <p className="text-sm text-[#49382e] mt-1">
                                    {selectedCustomer.email}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-[#a8895c]">Phone Number</p>
                                <p className="text-sm text-[#49382e] mt-1">
                                    {selectedCustomer.phone}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-[#a8895c]">Total Bookings</p>
                                <p className="text-sm text-[#49382e] mt-1">
                                    {selectedCustomer.bookings}
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => setSelectedCustomer(null)}
                            className="w-full mt-7 bg-[#49382e] text-white py-3 rounded-xl hover:bg-[#5c493d] transition"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminCustomers;
