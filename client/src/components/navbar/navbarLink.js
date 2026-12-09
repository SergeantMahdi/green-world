"use client"
import { Link, usePathname } from "@/libraries/i18n/navigation";
import { useTranslations } from "next-intl";

export default function NavbarLink({ href, localeName, scrolled, className, onClick = () => { } }) {
    const pathname = usePathname();
    const translate = useTranslations("Navbar");
    const isLinkActive = pathname === href && pathname !== "/contact";

    return (
        <li
            onClick={onClick}
            className={`${scrolled ? "nav-sm:hover:text-gray-500" : "nav-sm:hover:text-gray-200/90"} transition-[color] transition-smooth ${isLinkActive ? "border-b-4" : ""} ${scrolled ? "border-(--primary-color-900)" : "nav-sm:border-(--background-color) border-(--primary-color-900)"}`}>
            <Link
                className={`${className}`} href={href}>
                {translate(localeName)}
            </Link>
        </li>
    )
};