export default function SectionHeader({ title, description }) {

    return (
        <>
            <h2 className="mb-4">
                {title}
            </h2>
            <p className="max-w-[75ch]">
                {description}
            </p>
        </>
    )
};
