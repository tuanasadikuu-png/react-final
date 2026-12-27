import React, { useState } from "react";

function Booking() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        date: "",
        time: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        alert("Your booking request has been submitted!");

        setFormData({
            name: "",
            email: "",
            phone: "",
            service: "",
            date: "",
            time: "",
            message: "",
        });
    };

    return (
        <div className="bg-[#f8f5ef] min-h-screen">

            {/* HERO SECTION */}
            <section className="relative h-[350px] flex items-center justify-center">
                <img
                    src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1600&q=85"
                    alt="Beauty salon"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/45"></div>

                <div className="relative text-center text-white">
                    <p className="uppercase tracking-[5px] text-sm mb-4">
                        Studio Aksa
                    </p>

                    <h1 className="text-5xl md:text-6xl font-serif">
                        Book Your Appointment
                    </h1>

                    <p className="mt-5 text-sm tracking-wide">
                        A moment of beauty, just for you.
                    </p>
                </div>
            </section>

            {/* BOOKING SECTION */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">

                    {/* LEFT SIDE */}
                    <div className="pt-5">
                        <p className="text-[#a8895c] uppercase tracking-[4px] text-sm mb-4">
                            Your Beauty Experience
                        </p>

                        <h2 className="text-4xl md:text-5xl font-serif text-[#49382e] leading-tight mb-6">
                            Reserve Your Moment of Beauty
                        </h2>

                        <p className="text-[#81746a] leading-8 mb-8">
                            Take a moment for yourself and let us take care
                            of your beauty. Choose your preferred service
                            and request your appointment at Studio Aksa.
                        </p>

                        <div className="space-y-6 border-t border-[#dfd5c8] pt-8">

                            <div>
                                <h3 className="font-serif text-xl text-[#49382e] mb-2">
                                    Opening Hours
                                </h3>
                                <p className="text-[#81746a]">
                                    Monday - Saturday
                                </p>
                                <p className="text-[#81746a]">
                                    09:00 AM - 06:00 PM
                                </p>
                            </div>

                            <div>
                                <h3 className="font-serif text-xl text-[#49382e] mb-2">
                                    Need Assistance?
                                </h3>
                                <p className="text-[#81746a]">
                                    Contact us for more information about
                                    our services and appointments.
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* RIGHT SIDE - FORM */}
                    <div className="bg-white p-8 md:p-10 shadow-sm">

                        <div className="mb-8">
                            <p className="text-[#a8895c] uppercase tracking-[3px] text-xs mb-3">
                                Make a Reservation
                            </p>

                            <h2 className="text-3xl font-serif text-[#49382e]">
                                Booking Form
                            </h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div>
                                <label className="block text-sm text-[#49382e] mb-2">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                    className="w-full border border-[#e4ddd3] px-4 py-3 outline-none focus:border-[#a8895c]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-[#49382e] mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className="w-full border border-[#e4ddd3] px-4 py-3 outline-none focus:border-[#a8895c]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-[#49382e] mb-2">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number"
                                    required
                                    className="w-full border border-[#e4ddd3] px-4 py-3 outline-none focus:border-[#a8895c]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-[#49382e] mb-2">
                                    Select Service
                                </label>

                                <select
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-[#e4ddd3] px-4 py-3 bg-white outline-none focus:border-[#a8895c]"
                                >
                                    <option value="">Choose a service</option>
                                    <option value="Makeup">Professional Makeup</option>
                                    <option value="Hairstyling">Hairstyling</option>
                                    <option value="Nails">Nail Care</option>
                                    <option value="Face Treatments">Face Treatments</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">

                                <div>
                                    <label className="block text-sm text-[#49382e] mb-2">
                                        Date
                                    </label>

                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-[#e4ddd3] px-3 py-3 outline-none focus:border-[#a8895c]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-[#49382e] mb-2">
                                        Time
                                    </label>

                                    <input
                                        type="time"
                                        name="time"
                                        value={formData.time}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-[#e4ddd3] px-3 py-3 outline-none focus:border-[#a8895c]"
                                    />
                                </div>

                            </div>

                            <div>
                                <label className="block text-sm text-[#49382e] mb-2">
                                    Additional Message
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                    placeholder="Tell us anything we should know..."
                                    className="w-full border border-[#e4ddd3] px-4 py-3 outline-none focus:border-[#a8895c] resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#49382e] text-white py-4 uppercase tracking-[3px] text-sm hover:bg-[#a8895c] transition duration-300"
                            >
                                Request Appointment
                            </button>

                        </form>
                    </div>

                </div>
            </section>

        </div>
    );
}

export default Booking;

