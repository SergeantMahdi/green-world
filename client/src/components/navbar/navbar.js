"use client"

import { Link, usePathname } from "@/libraries/i18n/navigation";
import useScroll from "@/hooks/useScroll";
import NavbarLinkList, { NavbarLinkListMobile } from "./navbarLists";
import Image from "next/image";
import whiteLogo from "@/assets/logoVariants/greenWorld-white.png"
import originalLogo from "@/assets/logoVariants/greenWorld-trans.png"
import menuBlackIcon from "@/assets/icons/menu-black.svg"
import menuWhiteIcon from "@/assets/icons/menu-white.svg"
import "./navbar.css"
import { useState } from "react";


export default function Navbar() {
    const scrolled = useScroll();
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    function handleOpenMenu() {
        setIsMenuOpen((prev) => !prev);
    }

    const changeStyle = scrolled || pathname === "/contact";

    return (
        <header
            dir="ltr"
            className={`z-1000 fixed w-full  transition-colors border-b-1 transition-smooth ${changeStyle ? "bg-(--background-color) text-black border-(--gray-color)" : " border-transparent text-white"}`}>
            <nav
                className="flex py-1 justify-between px-(--nav-paddingX-mobile) sm:px-(--nav-paddingX-desktop)">
                <Link href="/">
                    <Image
                        src={changeStyle ? originalLogo : whiteLogo}
                        priority={true}
                        width={64}
                        height={64}
                        alt="Green World"
                        className="w-auto  h-9 nav-sm:h-16 aspect-square" />
                </Link>

                <NavbarLinkList
                    scrolled={scrolled} />

                <button
                    aria-label={isMenuOpen ? "Menu is opened" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    className="nav-sm:hidden cursor-pointer/"
                    onClick={handleOpenMenu}>
                    <Image
                        src={changeStyle ? menuBlackIcon : menuWhiteIcon}
                        width={36}
                        height={36}
                        alt="Open menu" />
                </button>
                <NavbarLinkListMobile
                    scrolled={scrolled}
                    setIsMenuOpen={setIsMenuOpen}
                    isMenuOpen={isMenuOpen} />
            </nav>
        </header >
    )
};
