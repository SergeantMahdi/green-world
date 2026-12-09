"use client"

import { useEffect, useState } from "react"

export default function useScroll(scrolledHeight = 20) {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        function isScrolling() {
            setScrolled(window.scrollY > scrolledHeight);
        }

        isScrolling();
        window.addEventListener("scroll", isScrolling);
        return () => window.removeEventListener("scroll", isScrolling);
    }, [scrolledHeight])

    return scrolled;
}