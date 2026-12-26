"use client"
import Image from "next/image";
import dropdownIcon from "@/assets/icons/chevron-down.svg"
import { useEffect, useRef, useState } from "react";

export default function DropdownInput({ name, options = [], label, error = null, placeholder, defaultValue = null }) {
    const optionList = useRef(null);

    const [selectedOption, setSelectedOption] = useState(options[defaultValue] || options[0]);
    const [menuOpen, setMenuOpen] = useState(false);

    function handleMenuClick() {
        setMenuOpen((prev) => !prev);
    }

    function handleOptionSelection(option) {
        setSelectedOption(option);
        setMenuOpen(false);
    }

    useEffect(() => {
        function handleClickOutside(event) {
            const clickedOutside = optionList.current && optionList.current?.contains(event.target);
            if (!clickedOutside) {
                setMenuOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [])

    return (
        <div className="flex flex-col gap-1">
            <label
                className="font-semibold"
                htmlFor={name}>
                {label}
            </label>
            <div
                ref={optionList}
                className={`relative cursor-pointer px-2 border-2 rounded-lg focus-within:border-green-500  border-gray bg-white ${error ? "border-red-600" : ""}`}>
                <input
                    className={`w-full placeholder:text-gray focus:outline-hidden px-2`}
                    type="hidden"
                    name={name}
                    id={name}
                    value={selectedOption.key} />
                <div
                    className="flex justify-between "
                    onClick={handleMenuClick}>
                    {selectedOption.label}
                    <Image
                        src={dropdownIcon}
                        width={20}
                        className={`transition-all h-auto ${menuOpen ? "rotate-180" : ""}`}
                        alt="" />
                </div>
                {
                    menuOpen &&
                    <ul
                        className="w-full z-1 absolute overflow-y-auto flex flex-col w-full top-full left-0 max-h-40 bg-white border-2 border-gray let-0 top-full mt-1 p-2 rounded-lg">
                        {
                            options.map((item) => {
                                if (item !== selectedOption)
                                    return (
                                        <li
                                            key={item.key}
                                            onClick={() => handleOptionSelection(item)}
                                            className="cursor-pointer md:hover:bg-primary-300 p-1 rounded-md">
                                            {item.label}
                                        </li>
                                    )
                            })}
                    </ul>
                }
            </div>
            {
                error &&
                <p className="text-red-600">
                    {error}
                </p>
            }
        </div>
    )
};
