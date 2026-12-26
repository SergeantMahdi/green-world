export default function PageHero({ title, description }) {
    return (
        <>
            <h1
                className="text-center font-semibold ">
                {title}
            </h1>
            <p className="max-w-[75ch] text-center text-white/75">
                {description}
            </p>
        </>
    )
};
