import React, { useState } from "react";
const galleryImages = [
    // MAKEUP
    {
        image: "https://images.squarespace-cdn.com/content/v1/53714266e4b0acdd68da7060/1688999026813-GFDE5XT433Q8Q8S16C27/IMG_2231.jpeg?format=2500w",
        category: "Makeup",
        title: "Warm Glam",
    },
    {
        image: "https://i.pinimg.com/originals/cc/1b/be/cc1bbe2f4e4ce1eef54d045ce8f7dea6.jpg",
        category: "Makeup",
        title: "Soft Glam",
    },
    {
        image: "https://iv1.lisimg.com/image/29439929/740full-leidy-amelia-labrador.jpg",
        category: "Makeup",
        title: "Nude Beauty",
    },
    {
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85",
        category: "Makeup",
        title: "Beauty Look",
    },

    // HAIR
    {
        image: "https://ritus-beauty-salon-k783.arcada.app/images/blowout.jpg",
        category: "Hair",
        title: "Luxury Blowout",
    },
    {
        image: "https://hiustuote.fi/cdn/shop/articles/shutterstock_430768936.jpg?v=1583399979",
        category: "Hair",
        title: "Bridal Hairstyle",
    },
    {
        image: "https://cdn.mos.cms.futurecdn.net/whowhatwear/posts/306362/wedding-hair-306362-1679860001038-main.jpg",
        category: "Hair",
        title: "Elegant Waves",
    },
    {
        image: "https://www.kmahair.com/data/org/30187/media/img/cache/1152x640/3516398_1152x640.jpg",
        category: "Hair",
        title: "Salon Styling",
    },

    // NAILS
    {
        image: "https://www.lulunails.be/assets/5c6f26ed-3b8d-47f9-99c4-feb498c5c388/ongles-french.png",
        category: "Nails",
        title: "French Elegance",
    },
    {
        image: "https://payload.salona.cz/api/media/file/image%20%2849%29-1.webp",
        category: "Nails",
        title: "Nude French",
    },
    {
        image: "https://i0.wp.com/accioblog.com/wp-content/uploads/2025/11/nude-french-tip-nails-marble.png?ssl=1",
        category: "Nails",
        title: "Minimal Nails",
    },
    {
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
        category: "Nails",
        title: "Nail Art",
    },

    {
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85",
        category: "Skincare",
        title: "Luxury Facial",
    },
    {
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85",
        category: "Skincare",
        title: "Relaxing Spa Treatment",
    },
    {
        image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=85",
        category: "Skincare",
        title: "Facial Care",
    },
    {
        image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=85",
        category: "Skincare",
        title: "Spa Experience",
    },
];

const categories = ["All", "Makeup", "Hair", "Nails", "Skincare"];

function Gallery() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredImages =
        activeCategory === "All"
            ? galleryImages
            : galleryImages.filter(
                (item) => item.category === activeCategory
            );

    return (
        <div className="bg-[#F5EFE6]">

            {/* Hero */}
            <section className="bg-[#211A16] py-28 px-6 text-center">
                <p className="text-[#C6A779] uppercase tracking-[5px] text-xs mb-5">
                    Our Portfolio
                </p>

                <h1 className="text-5xl md:text-7xl font-serif text-[#F5EFE6]">
                    Our Gallery
                </h1>

                <p className="text-[#C5B8AA] max-w-xl mx-auto mt-6 leading-7">
                    A collection of beauty, creativity and elegance.
                    Discover the Studio Aksa experience.
                </p>
            </section>

            {/* Gallery Introduction */}
            <section className="text-center px-6 pt-20 pb-10">
                <p className="text-[#A88960] uppercase tracking-[4px] text-xs mb-5">
                    Beauty in Every Frame
                </p>

                <h2 className="text-4xl md:text-5xl font-serif text-[#30251E]">
                    Explore Our Work
                </h2>
            </section>

            {/* Category Filters */}
            <section className="px-6 pb-12">
                <div className="flex flex-wrap justify-center gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-3 text-xs tracking-[2px] uppercase border transition duration-300 ${activeCategory === category
                                ? "bg-[#30251E] text-[#F5EFE6] border-[#30251E]"
                                : "border-[#C8B69D] text-[#827568] hover:bg-[#30251E] hover:text-white"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </section>

            {/* Images Grid */}
            <section className="px-6 md:px-16 pb-24">
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

                    {filteredImages.map((item, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-[420px] object-cover transition duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

                            <div className="absolute bottom-0 left-0 p-7 text-white opacity-0 group-hover:opacity-100 transition duration-500">
                                <p className="text-[#D7B98E] text-xs tracking-[3px] uppercase">
                                    {item.category}
                                </p>

                                <h3 className="text-2xl font-serif mt-2">
                                    {item.title}
                                </h3>
                            </div>
                        </div>
                    ))}

                </div>
            </section>

            {/* Final Section */}
            <section className="bg-[#E9DED0] py-20 px-6 text-center">
                <p className="text-[#A88960] uppercase tracking-[4px] text-xs mb-5">
                    Studio Aksa
                </p>

                <h2 className="text-4xl md:text-5xl font-serif text-[#30251E]">
                    Your Beauty Story Starts Here
                </h2>

                <p className="text-[#827568] mt-5">
                    Let us create something beautiful together.
                </p>

                <a
                    href="/booking"
                    className="inline-block mt-8 bg-[#30251E] text-[#F5EFE6] px-10 py-4 text-xs tracking-[3px] uppercase hover:bg-[#A88960] transition"
                >
                    Book an Appointment
                </a>
            </section>

        </div>
    );
}

export default Gallery;
