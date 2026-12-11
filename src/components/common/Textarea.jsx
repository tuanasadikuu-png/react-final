
const Textarea = ({
    label,
    name,
    placeholder,
    value,
    onChange,
    rows = 5,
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

            <textarea
                id={name}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                rows={rows}
                required={required}
                className="w-full border border-[#D8C8B5] bg-white px-4 py-3 text-[#594A3D] outline-none focus:border-[#A17B50] transition resize-y"
            />
        </div>
    );
};

export default Textarea;
