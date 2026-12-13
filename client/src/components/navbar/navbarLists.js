"use client"

import LanguageSelector from "./languageSelector";
import closeButtonImage from "@/assets/icons/close-button.svg"
import Image from "next/image";
import SocialMediaLinks from "../socialMediaLinks/socialMediaLinks";
import NavbarLink from "./navbarLink";

export default function NavbarLinkList({ scrolled }) {
    return (
        <ul
            className="hidden nav-sm:flex items-center gap-(--nav-items-gap) font-semibold">

            <NavbarLink
                href="/about"
                localeName="about"
                scrolled={scrolled} />

            <NavbarLink
                href="/our-approach"
                localeName="approach"
                scrolled={scrolled} />

            <LanguageSelector
                localeName="language" />

            <NavbarLink
                href="/contact"
                localeName="contact"
                scrolled={scrolled}
                className="shadow-lg bg-(--primary-color-900) text-black py-2 px-9 
                rounded-md transition-[background-color] transition-smooth hover:bg-(--primary-color-700)" />
        </ul>
    )
};

export function NavbarLinkListMobile({ scrolled, setIsMenuOpen, isMenuOpen }) {

    function handleCloseMenu() {
        setIsMenuOpen((prev) => !prev);
    }

    return (
        <div
            className={`${isMenuOpen ? "translate-y-[0%]" : "translate-y-[-150%]"} transition-[translate] transition-smooth flex nav-sm:hidden pb-10 flex-col gap-(--nav-items-gap) items-center absolute top-0 overflow-x-scroll right-0 w-full min-h-screen h-full text-black bg-(--background-color)`}>

            <div
                className="px-(--nav-paddingX-mobile) sm:px-(--nav-paddingX-desktop) w-full bg-(--primary-color-900) flex justify-end py-4">
                <button
                    onClick={handleCloseMenu}
                    aria-label="Open menu"
                    className="cursor-pointer" >
                    <Image
                        src={closeButtonImage}
                        width={36}
                        height={36}
                        alt="close button" />
                </button>
            </div>

            <ul
                className="flex flex-col items-center gap-(--nav-items-gap) w-full font-semibold">
                <NavbarLink onClick={handleCloseMenu} href="/" localeName="home" scrolled={scrolled} />
                <NavbarLink onClick={handleCloseMenu} href="/about" localeName="about" scrolled={scrolled} />
                <NavbarLink onClick={handleCloseMenu} href="/our-approach" localeName="approach" scrolled={scrolled} />
                <NavbarLink onClick={handleCloseMenu} href="/contact" localeName="contact" scrolled={scrolled} />
                <LanguageSelector localeName="language" />
            </ul>
            <div
                aria-hidden={true}
                className=" w-[90%] rounded-sm border-b-4 border-(--primary-color-900) "></div>

            <SocialMediaLinks />
        </div >
    )
}

