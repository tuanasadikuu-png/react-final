import React from "react";

function ContactHours() {
    const openingHours = [
        { day: "Monday", hours: "09:00 AM - 06:00 PM" },
        { day: "Tuesday", hours: "09:00 AM - 06:00 PM" },
        { day: "Wednesday", hours: "09:00 AM - 06:00 PM" },
        { day: "Thursday", hours: "09:00 AM - 06:00 PM" },
        { day: "Friday", hours: "09:00 AM - 06:00 PM" },
        { day: "Saturday", hours: "09:00 AM - 05:00 PM" },
        { day: "Sunday", hours: "Closed" },
    ];

    return (
        <section className="bg-white py-20 px-6">
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                <div>
                    <p className="text-[#a8895c] uppercase tracking-[4px] text-sm mb-4">
                        Visit Our Studio
                    </p>

                    <h2 className="text-4xl md:text-5xl font-serif text-[#49382e] mb-6">
                        Opening Hours
                    </h2>

                    <p className="text-[#81746a] leading-8">
                        We are here to make every visit special.
                        Check our opening hours and plan your next
                        beauty appointment with Studio Aksa.
                    </p>
                </div>

                <div className="bg-[#f8f5ef] p-8 md:p-10">
                    <h3 className="text-2xl font-serif text-[#49382e] mb-7">
                        Working Schedule
                    </h3>

                    <div className="space-y-5">
                        {openingHours.map((item) => (
                            <div
                                key={item.day}
                                className="flex justify-between items-center gap-4 border-b border-[#dfd5c8] pb-3"
                            >
                                <span className="text-[#49382e]">
                                    {item.day}
                                </span>

                                <span className="text-[#a8895c] text-sm">
                                    {item.hours}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}

export default ContactHours;
