
function AboutSection() {
    return (
        <section className="bg-[#211A16] text-[#F5EFE6] py-20 px-6 md:px-16">

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">

                {/* Left Side */}
                <div className="w-full md:w-1/2 flex justify-center">
                    <div className="border border-[#B89B72] w-52 h-52 flex items-center justify-center rounded-full">
                        <span className="text-[#B89B72] text-8xl font-serif">
                            A
                        </span>
                    </div>
                </div>

                {/* Right Side */}
                <div className="w-full md:w-1/2 text-center md:text-left">

                    <p className="text-[#B89B72] uppercase tracking-[4px] text-sm mb-4">
                        Welcome to Studio Aksa
                    </p>

                    <h2 className="text-3xl md:text-4xl font-serif mb-6">
                        Beauty is an Art
                    </h2>

                    <p className="text-[#D5C9BB] leading-8 text-sm md:text-base mb-6">
                        At Studio Aksa, we believe that beauty is more than
                        appearance. It is confidence, elegance and self-expression.
                        Our passion is to make every client feel special through
                        professional beauty services and personalized care.
                    </p>

                    <a
                        href="/about"
                        className="inline-block border border-[#B89B72] text-[#B89B72] px-8 py-3 text-xs tracking-widest uppercase hover:bg-[#B89B72] hover:text-[#211A16] transition duration-300"
                    >
                        Discover More
                    </a>

                </div>

            </div>

        </section>
    );
}

export default AboutSection;
