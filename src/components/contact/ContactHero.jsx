import React from "react";

function ContactHero() {
    return (
        <section className="relative h-[400px] flex items-center justify-center">

            <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=85"
                alt="Studio Aksa beauty salon"
                className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/50"></div>

            <div className="relative text-center text-white px-6">
                <p className="uppercase tracking-[5px] text-sm mb-5">
                    Studio Aksa
                </p>

                <h1 className="text-5xl md:text-6xl font-serif mb-5">
                    Get in Touch
                </h1>

                <p className="text-sm md:text-base tracking-wide">
                    We would love to hear from you.
                </p>
            </div>

        </section>
    );
}

export default ContactHero;
