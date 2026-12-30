import "./process.css"
import Image from "next/image";


export function ProcessList({ children }) {

    return (
        <ol className="flex flex-col justify-center w-full max-w">
            {children}
        </ol>)
};

export function ProcessItem({ count, title, description, imageSrc }) {

    return (
        <li className="divider">
            <div
                className="flex flex-col w-full items-center gap-9 md:justify-evenly md:flex-row">
                <div
                    className="grid grid-cols-[2rem_minmax(2rem,_1fr)] w-full content-center gap-0 sm:gap-4">
                    <span
                        aria-hidden={true}
                        className=" font-serif text-2xl md:text-4xl">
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
                        sizes={"(min-width: 60.25rem) 306px"}
                        src={imageSrc}
                        alt="" />
                </div>
            </div>
        </li>
    )
};
