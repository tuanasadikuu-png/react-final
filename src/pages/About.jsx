
import React from "react";
import { Link } from "react-router-dom";

function About() {
    return (
        <div className="bg-[#F5EFE6]">

            {/* Hero Section */}
            <section className="relative h-[550px] flex items-center justify-center">
                <img
                    src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1800&q=85"
                    alt="Beauty salon interior"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/45"></div>

                <div className="relative text-center px-6">
                    <p className="text-[#D7B98E] tracking-[5px] uppercase text-xs mb-5">
                        Welcome to Studio Aksa
                    </p>

                    <h1 className="text-5xl md:text-7xl font-serif text-white">
                        About Us
                    </h1>

                    <p className="text-white/80 mt-6 text-sm md:text-base">
                        Where beauty meets elegance.
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-24 px-6 md:px-16">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                    <div>
                        <p className="text-[#A88960] uppercase tracking-[4px] text-xs mb-5">
                            Our Story
                        </p>

                        <h2 className="text-4xl md:text-5xl font-serif text-[#30251E] leading-tight">
                            A Place Where Beauty
                            <span className="italic text-[#A88960]"> Becomes Art</span>
                        </h2>

                        <p className="text-[#827568] leading-8 mt-7">
                            Studio Aksa is a beauty destination created
                            for those who appreciate elegance, confidence
                            and personal care.
                        </p>

                        <p className="text-[#827568] leading-8 mt-4">
                            From professional makeup and hairstyling to
                            nail care and facial treatments, our goal is
                            to make every visit a special experience.
                            We believe that every detail matters.
                        </p>

                        <Link
                            to="/services"
                            className="inline-block mt-8 border border-[#A88960] text-[#30251E] px-8 py-4 text-xs tracking-[3px] uppercase hover:bg-[#A88960] hover:text-white transition duration-300"
                        >
                            Explore Services
                        </Link>
                    </div>

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85"
                            alt="Beauty professional"
                            className="w-full h-[520px] object-cover"
                        />

                        <div className="absolute -bottom-5 -left-5 border border-[#B89B72] w-full h-full -z-0"></div>
                    </div>

                </div>
            </section>

            {/* Our Philosophy */}
            <section className="bg-[#211A16] py-24 px-6 md:px-16">
                <div className="max-w-4xl mx-auto text-center">

                    <p className="text-[#C6A779] uppercase tracking-[5px] text-xs mb-6">
                        Our Philosophy
                    </p>

                    <h2 className="text-4xl md:text-6xl font-serif text-[#F5EFE6] leading-tight">
                        Beauty is not just
                        <span className="italic text-[#C6A779]"> how you look,</span>
                        it is how you feel.
                    </h2>

                    <div className="w-16 h-px bg-[#C6A779] mx-auto my-9"></div>

                    <p className="text-[#C5B8AA] leading-8 max-w-2xl mx-auto">
                        We believe beauty is personal. Our philosophy
                        is built around creativity, attention to detail
                        and making every client feel valued and confident.
                    </p>

                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 px-6 md:px-16">
                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-16">
                        <p className="text-[#A88960] uppercase tracking-[4px] text-xs mb-5">
                            The Studio Aksa Experience
                        </p>

                        <h2 className="text-4xl md:text-5xl font-serif text-[#30251E]">
                            Why Choose Us
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                        <div className="text-center p-8 border border-[#D8C9B6]">
                            <span className="text-4xl font-serif text-[#A88960]">01</span>
                            <h3 className="text-2xl font-serif text-[#30251E] mt-5">
                                Personal Care
                            </h3>
                            <p className="text-[#827568] text-sm leading-7 mt-4">
                                Every client deserves attention and a
                                beauty experience that feels personal.
                            </p>
                        </div>

                        <div className="text-center p-8 border border-[#D8C9B6]">
                            <span className="text-4xl font-serif text-[#A88960]">02</span>
                            <h3 className="text-2xl font-serif text-[#30251E] mt-5">
                                Attention to Detail
                            </h3>
                            <p className="text-[#827568] text-sm leading-7 mt-4">
                                We value the little details that make
                                every beauty look special.
                            </p>
                        </div>

                        <div className="text-center p-8 border border-[#D8C9B6]">
                            <span className="text-4xl font-serif text-[#A88960]">03</span>
                            <h3 className="text-2xl font-serif text-[#30251E] mt-5">
                                Elegance
                            </h3>
                            <p className="text-[#827568] text-sm leading-7 mt-4">
                                Our goal is to create timeless and
                                elegant beauty experiences.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Final Section */}
            <section className="bg-[#E9DED0] py-20 px-6 text-center">
                <p className="text-[#A88960] uppercase tracking-[4px] text-xs mb-5">
                    Your Beauty Journey
                </p>

                <h2 className="text-4xl md:text-5xl font-serif text-[#30251E]">
                    Discover Your Beauty
                </h2>

                <p className="text-[#827568] mt-5">
                    We would love to welcome you to Studio Aksa.
                </p>

                <Link
                    to="/booking"
                    className="inline-block mt-8 bg-[#30251E] text-[#F5EFE6] px-10 py-4 text-xs tracking-[3px] uppercase hover:bg-[#A88960] transition duration-300"
                >
                    Book an Appointment
                </Link>
            </section>

        </div>
    );
}

export default About;

