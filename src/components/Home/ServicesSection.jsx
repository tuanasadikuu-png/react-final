import React from "react";

const services = [
    {
        number: "01",
        title: "Makeup",
        description:
            "Professional makeup for every special occasion, designed to highlight your natural beauty.",
        image:
            "https://images.unsplash.com/photo-1709477542170-f11ee7d471a0?auto=format&fit=crop&w=900&q=85",
    },
    {
        number: "02",
        title: "Hairstyle",
        description:
            "Elegant hairstyles created with care to complete your perfect look.",
        image:
            "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=900&q=85",
    },
    {
        number: "03",
        title: "Nail Care",
        description:
            "Beautiful nail designs and professional care for every style.",
        image:
            "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
    },
    {
        number: "04",
        title: "Face Treatments",
        description:
            "Relaxing facial treatments that help your skin feel fresh and cared for.",
        image:
            "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85",
    },
];

function ServicesSection() {
    return (
        <section className="bg-[#F5EFE6] py-24 px-6 md:px-16">
            <div className="max-w-7xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-16">
                    <p className="text-[#A88960] uppercase tracking-[5px] text-xs mb-4">
                        Beauty & Elegance
                    </p>

                    <h2 className="text-4xl md:text-6xl font-serif text-[#30251E]">
                        Our Services
                    </h2>

                    <p className="text-[#827568] max-w-xl mx-auto mt-5 leading-7">
                        Discover our exclusive beauty services, where
                        every detail is designed to make you feel
                        confident, elegant and beautiful.
                    </p>
                </div>

                {/* Services Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service) => (
                        <div key={service.number} className="group">

                            <div className="overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-[350px] object-cover transition duration-700 group-hover:scale-105"
                                />
                            </div>

                            <div className="pt-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="text-[#A88960] text-xs tracking-widest">
                                        {service.number}
                                    </span>

                                    <div className="h-px bg-[#C8B69D] flex-1"></div>
                                </div>

                                <h3 className="text-2xl font-serif text-[#30251E]">
                                    {service.title}
                                </h3>

                                <p className="text-[#827568] text-sm leading-7 mt-3">
                                    {service.description}
                                </p>

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default ServicesSection;


