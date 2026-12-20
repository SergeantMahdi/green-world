import SectionHeader from "../sectionHeader/sectionHeader";
import Image from "next/image";
import { SecondaryButton } from "../buttons/buttons";
export default function Spotlight({ title, description, action = { href: null, label: null }, imageSrc }) {

    return (
        <div className="max-w w-full flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col gap-4">
                <SectionHeader title={title} description={description} />
                {
                    (action.href) &&
                    <SecondaryButton href={action.href}>
                        {action.label}
                    </SecondaryButton>
                }
            </div>
            <div className="relative image-size md:!w-[464px] md:!h-[356px] rounded-lg overflow-hidden shadow-md">
                <Image
                    className="image"
                    loading="lazy"
                    src={imageSrc}
                    fill
                    sizes={"(min-width: 60.25rem) 464px, 100vw"}
                    alt={title}
                />
            </div>
        </div>
    )
};
