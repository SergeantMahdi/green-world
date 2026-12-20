const variants = {
    light: {
        container: "bg-(--background-color)",
        markers: "marker:text-(--primary-color-800)",
    },
    green: {
        container: "bg-(--primary-color-800)",
        markers: "marker:text-white",
    },
};

export function FeatureItem({ text }) {
    return (
        <li>
            {text}
        </li>
    )
}

export function FeatureList({ children, title, variant = "light" }) {
    const style = variants[variant];
    console.log(style);
    console.log(variant);

    return (
        <div className={`w-full ${style.container} section-padding py-[36px]`}>
            <h3 className="mb-6">
                {title}
            </h3>
            <ul className={`flex flex-col list-disc ${style.markers} marker:text-2xl sm:marker:text-4xl section-padding`}>
                {children}
            </ul>
        </div>
    )
};
