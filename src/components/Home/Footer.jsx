import React from "react";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-[#211A16] text-[#F5EFE6] px-6 md:px-16 pt-20 pb-8">

            <div className="max-w-7xl mx-auto">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16">

                    {/* Logo and Description */}
                    <div className="md:col-span-1">
                        <h2 className="text-4xl font-serif tracking-wide text-[#C6A779]">
                            Studio Aksa
                        </h2>

                        <p className="text-[#B9AA9A] text-sm leading-7 mt-5">
                            Beauty is an art, and every detail matters.
                            Discover elegance, confidence and beauty
                            with Studio Aksa.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-serif text-[#C6A779] mb-6">
                            Quick Links
                        </h3>

                        <ul className="space-y-4 text-sm text-[#D5C9BC]">
                            <li><Link to="/" className="hover:text-[#C6A779] transition">Home</Link></li>
                            <li><Link to="/about" className="hover:text-[#C6A779] transition">About Us</Link></li>
                            <li><Link to="/services" className="hover:text-[#C6A779] transition">Services</Link></li>
                            <li><Link to="/gallery" className="hover:text-[#C6A779] transition">Gallery</Link></li>
                            <li><Link to="/booking" className="hover:text-[#C6A779] transition">Booking</Link></li>
                        </ul>
                    </div>

                    {/* Our Services */}
                    <div>
                        <h3 className="text-lg font-serif text-[#C6A779] mb-6">
                            Our Services
                        </h3>

                        <ul className="space-y-4 text-sm text-[#D5C9BC]">
                            <li>Professional Makeup</li>
                            <li>Hairstyling</li>
                            <li>Nail Care</li>
                            <li>Face Treatments</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-serif text-[#C6A779] mb-6">
                            Contact Us
                        </h3>

                        <ul className="space-y-4 text-sm text-[#D5C9BC]">
                            <li>Vushtrri, Kosovo</li>
                            <li>Phone: +383 XX XXX XXX</li>
                            <li>Email: studioaksa@gmail.com</li>
                        </ul>

                        <div className="flex gap-5 mt-6 text-sm">
                            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="hover:text-[#C6A779] transition">
                                Instagram
                            </a>

                            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="hover:text-[#C6A779] transition">
                                Facebook
                            </a>
                        </div>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="border-t border-[#574638] pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-xs text-[#A99A8A]">
                        © {new Date().getFullYear()} Studio Aksa. All rights reserved.
                    </p>

                    <p className="text-xs text-[#C6A779] tracking-widest">
                        BEAUTY • ELEGANCE • CONFIDENCE
                    </p>

                </div>

            </div>
        </footer>
    );
}

export default Footer;
