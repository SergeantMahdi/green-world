import Image from "next/image";

export default function Card({ title, description, imageSrc }) {
    return (
        <div className="shadow-lg flex flex-col gap-4  md:max-w-[390px] h-full bg-(--background-color) overflow-hidden rounded-lg">
            <div className="relative w-full min-h-[290px]">
                <Image
                    className="object-cover object-center"
                    src={imageSrc}
                    alt=""
                    fill
                    loading="lazy"
                    sizes={"(min-width: 60.25rem) 390px, 100vw"} />
            </div>
            <div className="p-4">
                <h3 className="mb-2">
                    {title}
                </h3>
                <p>
                    {description}
                </p>
            </div>
        </div>
    )
};
