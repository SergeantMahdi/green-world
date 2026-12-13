export function FeatureItem({ text }) {
    return (
        <li>
            {text}
        </li>
    )
}

export function FeatureList({ children, title, bgColor = "white" }) {
    return (
        <div className={`w-full ${bgColor === "green" ? "bg-(--primary-color-800)" : "bg-(--background-color)"} section-padding py-[36px]`}>
            <h3 className="mb-6">
                {title}
            </h3>
            <ul className={`flex flex-col list-disc ${bgColor === "green" ? " marker:text-white" : " marker:text-(--primary-color-800)"} marker:text-2xl sm:marker:text-4xl section-padding`}>
                {children}
            </ul>
        </div>
    )
};
