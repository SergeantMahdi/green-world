"use client"
import { Link, usePathname } from "@/libraries/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { routing } from "@/libraries/i18n/routing";

const languages = {
    "en-Us": "English",
    "fa-Ir": "Farsi",
    "fi-Fi": "Finnish"
}

export default function LanguageSelector({ localeName }) {
    const translate = useTranslations("Navbar");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const activeLanguage = useLocale();
    const pathname = usePathname();

    function handleMenuClick() {
        setIsMenuOpen((prev) => !prev);
    }

    const listRef = useRef(null);
    const buttonRef = useRef(null);
    useEffect(() => {
        function handleClickOutside(event) {
            const clickedButton = buttonRef.current && buttonRef.current?.contains(event.target);
            const clickedList = listRef.current && listRef.current?.contains(event.target);
            if (!clickedButton && !clickedList) {
                setIsMenuOpen((prev) => !prev);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isMenuOpen])

    return (
        <li className="transition-[color] transition-smooth cursor-pointer relative">
            <button
                ref={buttonRef}
                onClick={handleMenuClick}
                type="button"
                className="cursor-pointer"
                aria-expanded={isMenuOpen}
                aria-controls="language-menu"
            >
                {translate(localeName)}
            </button>
            <ul ref={listRef} className={`text-black cursor-default flex flex-col gap-4 rounded-lg absolute bg-(--background-color) min-w-42 border-1 p-4 sm:top-16 top-8 -left-16 ${!isMenuOpen ? "hidden" : ""}`}>
                {
                    routing.locales.map((locale) =>
                        <li key={locale} className={`px-2 py-1 border-l-4 border-(--background-color) ${locale === activeLanguage ? "border-(--primary-color-900)" : ""}`} >
                            <Link href={pathname} locale={locale}>
                                {languages[locale]}
                            </Link>
                        </li>)
                }

            </ul>
        </li>
    )
};
