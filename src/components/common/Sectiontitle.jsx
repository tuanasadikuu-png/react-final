
function SectionTitle({
    subtitle,
    title,
    description,
    align = "center",
}) {
    return (
        <div
            className={`flex flex-col gap-4 ${align === "center" ? "items-center text-center" : "items-start text-left"
                }`}
        >
            {subtitle && (
                <p className="text-sm uppercase tracking-[4px] text-[#A17B50]">
                    {subtitle}
                </p>
            )}

            <h2 className="text-3xl md:text-5xl font-serif text-[#594A3D]">
                {title}
            </h2>

            {description && (
                <p className="max-w-2xl text-[#88745E] leading-relaxed">
                    {description}
                </p>
            )}
        </div>
    );
}

export default SectionTitle;
