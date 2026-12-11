
const Input = ({
    label,
    name,
    type = "text",
    placeholder,
    value,
    onChange,
    required = false,
}) => {
    return (
        <div className="flex flex-col gap-2 w-full">
            {label && (
                <label
                    htmlFor={name}
                    className="text-sm text-[#594A3D] font-medium"
                >
                    {label}
                </label>
            )}

            <input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                className="w-full border border-[#D8C8B5] bg-white px-4 py-3 text-[#594A3D] outline-none focus:border-[#A17B50] transition"
            />
        </div>
    );
};

export default Input;
