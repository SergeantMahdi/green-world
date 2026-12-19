import Image from "next/image"

export default function SpecialistCard({ title, description, imageSrc }) {
    return (
        <li
            className="bg-white flex flex-col-reverse sm:flex-row justify-end sm:justify-between gap-6 p-2 rounded-lg shadow-lg border-1 sm:min-w-[460px]">
            <div className="">
                <h3 className="mb-4">
                    -{title}-
                </h3>
                <p>
                    {description}
                </p>
            </div>
            <div className="relative min-w-40 h-40 aspect-square overflow-hidden rounded-lg">
                <Image
                    draggable={false}
                    src={imageSrc}
                    width={160}
                    height={160}
                    alt={title}
                    className="h-full w-full object-cover object-top" />
            </div>
        </li>
    )
};
