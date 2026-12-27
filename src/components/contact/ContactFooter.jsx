import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";

function ContactFooter() {
    return (
        <footer className="bg-[#49382e] text-[#f8f5ef] pt-16 pb-8 px-6">

            <div className="max-w-6xl mx-auto">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-[#766456]">

                    {/* BRAND */}
                    <div>
                        <h2 className="text-3xl font-serif tracking-wide mb-5">
                            Studio Aksa
                        </h2>

                        <p className="text-[#d4c7b8] leading-7 max-w-sm">
                            Your beauty, our passion. Discover a place
                            where elegance, care and beauty come together.
                        </p>

                        <div className="flex gap-4 mt-6">
                            <a href="#" className="hover:text-[#c5a477] transition">
                                Instagram
                            </a>

                            <a href="#" className="hover:text-[#c5a477] transition">
                                Facebook
                            </a>
                        </div>
                    </div>

                    {/* QUICK LINKS */}
                    <div>
                        <h3 className="text-xl font-serif mb-5">
                            Quick Links
                        </h3>

                        <ul className="space-y-3 text-[#d4c7b8]">
                            <li><Link to="/" className="hover:text-white">Home</Link></li>
                            <li><Link to="/about" className="hover:text-white">About</Link></li>
                            <li><Link to="/services" className="hover:text-white">Services</Link></li>
                            <li><Link to="/gallery" className="hover:text-white">Gallery</Link></li>
                            <li><Link to="/booking" className="hover:text-white">Booking</Link></li>
                        </ul>
                    </div>

                    {/* CONTACT */}
                    <div>
                        <h3 className="text-xl font-serif mb-5">
                            Contact Us
                        </h3>

                        <ul className="space-y-4 text-[#d4c7b8]">
                            <li>Vushtrri, Kosovo</li>
                            <li>+383 XX XXX XXX</li>
                            <li>studioaksa@gmail.com</li>
                        </ul>

                        <Link
                            to="/booking"
                            className="inline-block mt-7 border border-[#c5a477] text-[#c5a477] px-6 py-3 text-xs tracking-[2px] uppercase hover:bg-[#c5a477] hover:text-white transition"
                        >
                            Book Appointment
                        </Link>
                    </div>

                </div>

                {/* BOTTOM */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8">

                    <p className="text-xs text-[#c9b9a8] text-center">
                        © {new Date().getFullYear()} Studio Aksa. All Rights Reserved.
                    </p>

                    <a
                        href="#"
                        className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#c5a477] hover:text-white transition"
                    >
                        Back to Top
                        <ArrowUp size={16} />
                    </a>

                </div>

            </div>
        </footer>
    );
}

export default ContactFooter;