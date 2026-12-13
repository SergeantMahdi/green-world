export default function SectionHeader({ title, description, className = "" }) {

    return (
        <div className={`flex flex-col ${className}`}>
            <h2 className="mb-4">
                {title}
            </h2>
            <p className="md:max-w-[60ch]">
                {description}
            </p>
        </div>
    )
};
