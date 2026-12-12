import "./process.css"
import Image from "next/image";

export default function ProcessItem({ count, title, description, imageSrc }) {

    return (
        <li className="divider">
            <div
                className="m-auto flex flex-col w-full items-center gap-9 step-md:justify-evenly step-md:flex-row">
                <div
                    className="grid grid-cols-[3rem_minmax(2rem,_1fr)] w-full content-center gap-0 sm:gap-4">
                    <span
                        className=" font-serif text-2xl step-md:text-4xl">
                        {count}.
                    </span>
                    <div className="justify-self-center">
                        <h3
                            className="font-semibold mb-4">
                            {title}
                        </h3>
                        <p
                            className="max-w-[55ch]">
                            {description}
                        </p>
                    </div>
                </div>

                <div
                    className="relative image-size ">
                    <Image
                        loading="lazy"
                        className="rounded-lg image shadow-md"
                        fill
                        sizes={"(min-width: 60.25rem) 306px, 100vw"}
                        src={imageSrc}
                        alt={title} />
                </div>
            </div>
        </li>
    )
};
