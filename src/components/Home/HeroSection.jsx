

import heroImage from "../../assets/images/hero-image.jpg";
import Button from "../common/Button";

const HeroSection = () => {
    return (
        <section className="bg-[#F5EFE6] min-h-[650px] flex items-center">
            <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">


                <div className="space-y-6">

                    <p className="text-[#A17B50] uppercase tracking-[4px] text-sm">
                        Welcome to Studio Aksa
                    </p>

                    <h1 className="text-5xl md:text-6xl font-serif text-[#594A3D] leading-tight">
                        Beauty is an art,
                        <span className="block italic text-[#B08D57]">
                            and you are the masterpiece.
                        </span>
                    </h1>

                    <p className="text-[#88745E] text-lg leading-relaxed max-w-lg">
                        Discover beauty, elegance and confidence with our
                        professional beauty services. Let us make every
                        moment special.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">

                        <div className="flex flex-wrap gap-4 pt-4">
                            <Button to="/booking">
                                BOOK APPOINTMENT
                            </Button>

                            <Button to="/services" variant="secondary">
                                OUR SERVICES
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <img
                        src={heroImage}
                        alt="Professional beauty portrait"
                        className="w-full h-[500px] object-cover"
                    />
                </div>

            </div>
        </section>
    );
};

export default HeroSection;