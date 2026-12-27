"use client"
import { useEffect, useState, useRef, useMemo } from "react";
import searchIcon from "@/assets/icons/search.svg"
import Image from "next/image";
import countries from "./countries";
import { useLocale } from "next-intl";

export function NOInput({ name, label, placeholder = "", error = null, notFoundError, defaultValue = null, optional = null }) {
    const countryListRef = useRef(null);

    const locale = useLocale();
    const countryNames = useMemo(
        () => new Intl.DisplayNames([locale], { type: "region" }),
        [locale]
    );

    const collator = useMemo(() => new Intl.Collator(locale, { sensitivity: "base" }), [locale])

    const sortedCountries = useMemo(() => [...countries].sort((a, b) => {
        const nameA = countryNames.of(a.countryCode) ?? a.countryCode;
        const nameB = countryNames.of(b.countryCode) ?? b.countryCode;
        return collator.compare(nameA, nameB);
    }), [countryNames, collator]);
    const [selectedCountry, setSelectedCountry] = useState({ countryCode: sortedCountries.find((item) => item === defaultValue?.phoneCode), phoneCode: defaultValue?.phoneCode || "+1", });
    const [filteredCountries, setFilteredCountries] = useState(sortedCountries);
    const [menuOpen, setMenuOpen] = useState(false);

    function handleMenuClick() {
        setMenuOpen((prev) => !prev);
    }

    function handleCountrySelection(country) {
        setSelectedCountry(country);
        setFilteredCountries(sortedCountries);
        setMenuOpen(false);
    }

    function handleSearch(event) {
        const searchedCountry = event.target.value.toLowerCase();
        const filtered = sortedCountries.filter((item) => {
            const name = countryNames.of(item.countryCode)?.toLowerCase();
            return name.startsWith(searchedCountry);
        });
        setFilteredCountries(filtered);
    }

    useEffect(() => {
        function handleClickOutside(event) {
            const clickedOutside = countryListRef.current && countryListRef.current?.contains(event.target);
            if (!clickedOutside) {
                setMenuOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [])



    return (
        <div className="flex flex-col gap-1">
            <div className="flex justify-between">
                <label
                    className="font-semibold"
                    htmlFor={name}>
                    {label}
                </label>
                {
                    optional &&
                    <span className="text-gray">
                        ({optional})
                    </span>
                }
            </div>
            <div
                ref={countryListRef}
                className={`bg-white flex relative rounded-lg  border-2 border-gray focus-within:border-green-500 ${error ? "border-red-600" : ""}`}>
                <div onClick={handleMenuClick} className="text-center rounded-bl-md rounded-tl-md min-w-14 cursor-pointer bg-primary-900 px-2 ">
                    {selectedCountry.phoneCode}
                </div>
                <input
                    className={`w-full px-2 placeholder:text-gray focus:outline-hidden `}
                    type="tel"
                    name={name}
                    id={name}
                    defaultValue={defaultValue?.phone}
                    placeholder={placeholder} />
                <input
                    // Phone number and phoneCode will be combined in the server action
                    type="hidden"
                    name="phoneCode"
                    value={selectedCountry.phoneCode}
                />

                {
                    menuOpen &&
                    <ul
                        className="w-full z-1 absolute overflow-y-auto flex flex-col w-full max-h-40 bg-white border-2 border-gray let-0 top-full left-0 mt-1 p-2 rounded-lg">
                        <li className="sticky top-0 bg-white flex gap-1 px-2 mb-2 border-2 rounded-lg border-gray">
                            <Image src={searchIcon}
                                className="h-auto w-auto"
                                loading="lazy"
                                alt="" />
                            <input
                                onChange={handleSearch}
                                className="w-full px-1 focus:outline-hidden"
                                type="search" />
                        </li>

                        {
                            filteredCountries.length > 0 ?
                                filteredCountries.map((item) => (
                                    <li
                                        key={item.countryCode}
                                        onClick={() => handleCountrySelection(item)}
                                        className="cursor-pointer md:hover:bg-primary-300 p-1 rounded-md">
                                        {countryNames.of(item.countryCode)}
                                    </li>
                                )) : <li>{notFoundError}</li>}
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
}