"use client"
import { useRef, useState } from "react"

export default function ScrollableList({ children }) {
    const listRef = useRef(null);
    const drag = useRef({ active: false, startX: 0, scrollLeft: 0 });
    const [isDragging, setIsDragging] = useState(false);
    function handlePointerDown(e) {
        if (e.pointerType !== "mouse")
            return;
        const element = listRef.current;
        drag.current = { active: true, startX: e.clientX, scrollLeft: element.scrollLeft }
        setIsDragging(true);
        element.setPointerCapture(e.pointerId);
    }

    function handlePointerMove(e) {
        if (!drag.current.active)
            return;
        const dragX = e.clientX - drag.current.startX;
        listRef.current.scrollLeft = drag.current.scrollLeft - dragX;

    }

    function endDrag(e) {
        if (!drag.current.active) return;
        drag.current.active = false;
        setIsDragging(false);
        listRef.current.releasePointerCapture?.(e.pointerId);
    }
    return (
        <ul
            ref={listRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            className={`flex px-10 gap-4 overflow-x-auto select-none
                 [mask-image:linear-gradient(to_right,transparent,black_48px,black_calc(100%-48px),transparent)]
                [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}>
            {children}
        </ul>
    )
};
