import { Link } from "@/libraries/i18n/navigation";
import Image from "next/image";
import arrowRightBlackIcon from "@/assets/icons/arrow-right-black.svg";
import arrowRightWhiteIcon from "@/assets/icons/arrow-right-white.svg";

export function PrimaryButton({ href, children }) {
    return (
        <Link
            className="rounded-lg py-2 px-8 w-full sm:w-auto text-center transition-[background-color] transition-smooth bg-(--primary-color-900) md:hover:bg-(--primary-color-700)  text-black "
            href={href}>
            {children}
        </Link>


    )
}

export function SecondaryButton({ href, icon = true, hover = true, iconColor = "white", children }) {
    return (
        <Link
            dir="ltr"
            className={`flex items-center gap-2 transition-colors transition-smooth border-b-2 border-transparent ${hover ? "sm:hover:border-white" : " "}`}
            href={href}>
            {children}
            {
                icon &&
                <Image
                    src={iconColor === "white" ? arrowRightWhiteIcon : arrowRightBlackIcon}
                    width={46}
                    height={46}
                    alt="" />
            }
        </Link>
    )
}