
import { Link } from "react-router-dom";
import Button from "./common/Button";

const NavBar = () => {
    return (
        <nav className="w-full bg-[#F5EFE6] border-b border-[#E5D8C8]">
            <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">


                <Link to="/" className="flex flex-col">
                    <span className="text-2xl font-serif tracking-widest text-[#A17B50]">
                        STUDIO AKSA
                    </span>
                    <span className="text-[10px] tracking-[4px] text-[#88745E]">
                        BEAUTY & ELEGANCE
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-sm text-[#594A3D] hover:text-[#B08D57] transition">
                        Home
                    </Link>


                    <Link to="/about" className="text-sm text-[#594A3D] hover:text-[#B08D57] transition">
                        About
                    </Link>

                    <Link to="/services" className="text-sm text-[#594A3D] hover:text-[#B08D57] transition">
                        Services
                    </Link>

                    <Link to="/gallery" className="text-sm text-[#594A3D] hover:text-[#B08D57] transition">
                        Gallery
                    </Link>

                    <Link to="/contact" className="text-sm text-[#594A3D] hover:text-[#B08D57] transition">
                        Contact
                    </Link>
                    <Link
                        to="/login"
                        className="px-5 py-2 rounded-full border border-[#A17B50] text-[#8B6B45] text-sm font-medium hover:bg-[#EDE2D3] transition duration-300"
                    >
                        Log In
                    </Link>

                    <Link
                        to="/register"
                        className="px-5 py-2 rounded-full bg-[#A17B50] text-white text-sm font-medium hover:bg-[#80613F] transition duration-300 shadow-sm"
                    >
                        Register
                    </Link>
                </div>


                <Button to="/booking">
                    BOOK NOW
                </Button>

            </div>
        </nav>
    );
};

export default NavBar;