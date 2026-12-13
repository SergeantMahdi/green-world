import { Link } from "@/libraries/i18n/navigation";
import { PrimaryButton } from "../buttons/buttons";

export default function ContactSection({ title, description, href, label }) {
    return (
        <div className="flex flex-col justify-center items-center gap-4">
            <h2>
                {title}
            </h2>
            <p className="text-center max-w-[75ch]">
                {description}
            </p>
            <PrimaryButton href={href}>
                {label}
            </PrimaryButton>
        </div>
    )
};
