
import React from "react";
import { Link } from "react-router-dom";

const services = [
    {
        number: "01",
        title: "Professional Makeup",
        description:
            "Discover professional makeup designed to highlight your natural beauty. From soft glam to elegant evening looks, every detail is carefully created for your special occasion.",
        category: "MAKEUP",
        image:
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85",
    },
    {
        number: "02",
        title: "Hairstyling",
        description:
            "From elegant curls to sophisticated hairstyles, we create beautiful looks that complement your personality and special moments.",
        category: "HAIR",
        image:
            "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1000&q=85",
    },
    {
        number: "03",
        title: "Nail Care",
        description:
            "Enjoy elegant nail designs and professional nail care. Discover beautiful styles with attention to every little detail.",
        category: "NAILS",
        image:
            "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=85",
    },
    {
        number: "04",
        title: "Face Treatments",
        description:
            "Take time for yourself with relaxing facial treatments focused on skincare, comfort and a refreshing experience.",
        category: "SKINCARE",
        image:
            "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
    },
];

function Services() {
    return (
        <div className="bg-[#F5EFE6]">

            {/* Hero */}
            <section className="relative h-[450px] flex items-center justify-center">
                <img
                    src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1800&q=85"
                    alt="Beauty studio"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/50"></div>

                <div className="relative text-center px-6">
                    <p className="text-[#D7B98E] tracking-[5px] text-xs uppercase mb-5">
                        The Art of Beauty
                    </p>

                    <h1 className="text-5xl md:text-7xl font-serif text-white">
                        Our Services
                    </h1>

                    <p className="text-white/80 mt-6">
                        Discover the beauty experience at Studio Aksa.
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="py-20 px-6 text-center">
                <p className="text-[#A88960] tracking-[4px] text-xs uppercase mb-5">
                    What We Offer
                </p>

                <h2 className="text-4xl md:text-5xl font-serif text-[#30251E]">
                    Beauty in Every Detail
                </h2>

                <p className="max-w-2xl mx-auto text-[#827568] leading-8 mt-6">
                    At Studio Aksa, we offer a selection of beauty
                    services created to make every visit special.
                    Explore our services and find the perfect
                    experience for you.
                </p>
            </section>

            {/* Services */}
            <section className="px-6 md:px-16 pb-24">
                <div className="max-w-7xl mx-auto space-y-20">

                    {services.map((service, index) => (
                        <div
                            key={service.number}
                            className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? "md:[&>div:first-child]:order-2" : ""
                                }`}
                        >

                            <div className="overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-[420px] object-cover hover:scale-105 transition duration-700"
                                />
                            </div>

                            <div className="py-5">
                                <p className="text-[#A88960] text-xs tracking-[4px] mb-5">
                                    {service.category}
                                </p>

                                <div className="flex items-center gap-4 mb-4">
                                    <span className="text-[#B89B72] font-serif text-xl">
                                        {service.number}
                                    </span>

                                    <div className="h-px bg-[#C8B69D] flex-1"></div>
                                </div>

                                <h3 className="text-4xl md:text-5xl font-serif text-[#30251E]">
                                    {service.title}
                                </h3>

                                <p className="text-[#827568] leading-8 mt-7">
                                    {service.description}
                                </p>

                                <Link
                                    to="/booking"
                                    className="inline-block mt-8 border border-[#A88960] text-[#30251E] px-8 py-4 text-xs tracking-[3px] uppercase hover:bg-[#A88960] hover:text-white transition duration-300"
                                >
                                    Book Now
                                </Link>
                            </div>

                        </div>
                    ))}

                </div>
            </section>

            {/* Final CTA */}
            <section className="bg-[#211A16] py-24 px-6 text-center">
                <p className="text-[#C6A779] tracking-[4px] text-xs uppercase mb-5">
                    Studio Aksa
                </p>

                <h2 className="text-4xl md:text-5xl font-serif text-[#F5EFE6]">
                    Your Beauty, Our Passion
                </h2>

                <p className="text-[#C5B8AA] mt-5">
                    Let us make your next beauty experience special.
                </p>

                <Link
                    to="/booking"
                    className="inline-block mt-9 bg-[#C6A779] text-[#211A16] px-10 py-4 text-xs tracking-[3px] uppercase hover:bg-[#F5EFE6] transition"
                >
                    Make an Appointment
                </Link>
            </section>

        </div>
    );
}

export default Services;

