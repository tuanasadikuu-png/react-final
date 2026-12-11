
import { Link } from "react-router-dom";

const Button = ({
    to,
    children,
    variant = "primary",
    type = "button",
    onClick,
}) => {
    const styles = {
        primary:
            "bg-[#A17B50] text-white hover:bg-[#80603D]",
        secondary:
            "border border-[#A17B50] text-[#A17B50] hover:bg-[#A17B50] hover:text-white",
    };

    const className = `${styles[variant]} inline-block px-8 py-4 text-sm tracking-wider transition duration-300`;

    if (to) {
        return (
            <Link to={to} className={className}>
                {children}
            </Link>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            className={className}
        >
            {children}
        </button>
    );
};

export default Button;
