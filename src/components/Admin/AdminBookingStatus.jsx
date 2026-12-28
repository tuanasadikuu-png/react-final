import React, { useState } from "react";
import { Check, Clock, X, CheckCircle } from "lucide-react";

function AdminBookingStatus() {
    const [status, setStatus] = useState("Pending");

    const statusOptions = [
        {
            name: "Pending",
            description: "Waiting for confirmation",
            icon: Clock,
            color: "bg-yellow-100 text-yellow-700",
        },
        {
            name: "Accepted",
            description: "Booking has been confirmed",
            icon: Check,
            color: "bg-green-100 text-green-700",
        },
        {
            name: "Rejected",
            description: "Booking has been declined",
            icon: X,
            color: "bg-red-100 text-red-700",
        },
        {
            name: "Completed",
            description: "Appointment has been completed",
            icon: CheckCircle,
            color: "bg-blue-100 text-blue-700",
        },
    ];

    const selectedStatus = statusOptions.find(
        (option) => option.name === status
    );

    return (
        <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mt-8">
            <div className="mb-6">
                <p className="text-xs uppercase tracking-[3px] text-[#a8895c]">
                    Appointment Management
                </p>

                <h2 className="text-2xl font-serif text-[#49382e] mt-2">
                    Booking Status
                </h2>

                <p className="text-sm text-[#81746a] mt-2">
                    Update the current status of this appointment.
                </p>
            </div>

            <div className="bg-[#faf8f4] rounded-xl p-5 mb-6">
                <p className="text-xs text-[#9a8d82] mb-2">
                    Current Status
                </p>

                <span
                    className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${selectedStatus.color}`}
                >
                    {selectedStatus.name}
                </span>

                <p className="text-sm text-[#81746a] mt-3">
                    {selectedStatus.description}
                </p>
            </div>

            <div>
                <h3 className="text-sm font-medium text-[#49382e] mb-4">
                    Change Booking Status
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {statusOptions.map((option) => {
                        const Icon = option.icon;
                        const isSelected = status === option.name;

                        return (
                            <button
                                key={option.name}
                                type="button"
                                onClick={() => setStatus(option.name)}
                                className={`flex items-center gap-3 p-4 rounded-xl border text-left transition ${isSelected
                                    ? "border-[#a8895c] bg-[#faf8f4]"
                                    : "border-[#eee5dc] hover:border-[#c5a477]"
                                    }`}
                            >
                                <div className={`p-2 rounded-lg ${option.color}`}>
                                    <Icon size={18} />
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-[#49382e]">
                                        {option.name}
                                    </p>

                                    <p className="text-xs text-[#9a8d82] mt-1">
                                        {option.description}
                                    </p>
                                </div>

                                {isSelected && (
                                    <Check
                                        size={18}
                                        className="ml-auto text-[#a8895c]"
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="mt-6 flex justify-end">
                <button
                    type="button"
                    onClick={() => alert(`Booking status changed to ${status}`)}
                    className="bg-[#49382e] text-white px-6 py-3 rounded-lg text-sm hover:bg-[#665044] transition"
                >
                    Save Status
                </button>
            </div>
        </section>
    );
}

export default AdminBookingStatus;
