import logoImage from "@/assets/logoVariants/greenWorld-white.png"
import mailIcon from "@/assets/icons/mail.svg"
import phoneIcon from "@/assets/icons/phone.svg"
import finlandIcon from "@/assets/icons/finland.png"
import { Link } from "@/libraries/i18n/navigation"
import Image from "next/image"
import { getTranslations } from "next-intl/server"

function ResourceList({ title, children }) {
    return (
        <div>
            <h3 className="mb-5">
                {title}
            </h3>
            <ul className="flex flex-col gap-[24px]">
                {
                    children
                }
            </ul>
        </div>
    )
};


function ResourceLink({ children, href, onNewTap = false }) {

    return (
        <li>
            {
                !onNewTap ?
                    <Link
                        className="sm:hover:text-white transition-colors"
                        href={href}>
                        {children}
                    </Link>
                    :
                    <a
                        className="sm:hover:text-white transition-colors"
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer">
                        {children}
                    </a>
            }
        </li>
    )
};


const navigationLinks = [
    {
        href: "/",
        key: "link1",

    },
    {
        href: "/about",
        key: "link2",

    },
    {
        href: "/our-approach",
        key: "link3",

    },
    {
        href: "/contact",
        key: "link4",

    }
]

const externalResourceLinks = [
    {
        href: "https://en.wikipedia.org/wiki/Seed_ball",
        key: "link1"
    },
    {
        href: "https://en.wikipedia.org/wiki/Agricultural_drone",
        key: "link2"

    },
]

export default async function Footer() {
    const translate = await getTranslations("Footer");

    return (
        <footer
            dir="ltr"
            className="section-padding bg-(--primary-color-500) !pb-0">
            <div className="flex max-w m-auto flex-wrap justify-center sm:justify-between w-full md:px-8 gap-9">
                <div className="flex flex-wrap justify-center sm:justify-between sm:flex-row gap-[76px]">
                    <ResourceList title={translate("company.title")}>
                        {
                            navigationLinks.map(link => (
                                <ResourceLink
                                    key={link.key}
                                    href={link.href}>
                                    {translate(`company.links.${link.key}`)}
                                </ResourceLink>
                            ))
                        }
                    </ResourceList>

                    <ResourceList title={translate("external.title")}>
                        {
                            externalResourceLinks.map(link => (
                                <ResourceLink
                                    key={link.key}
                                    onNewTap={true}
                                    href={link.href}>
                                    {translate(`external.links.${link.key}`)}
                                </ResourceLink>
                            ))
                        }
                    </ResourceList>

                    <ResourceList title={translate("contact.title")}>
                        <li className="flex items-center gap-2 ">
                            <Image
                                draggable={false}
                                loading="lazy"
                                className="h-auto"
                                src={phoneIcon}
                                width={30}
                                alt="" />
                            <a
                                className=" sm:hover:text-white transition-colors"
                                href={"tel:+000000000000"}>
                                +358 88 289 2341
                            </a>
                        </li>
                        <li className="flex items-center gap-2">
                            <Image
                                draggable={false}
                                loading="lazy"
                                className="h-auto"
                                src={mailIcon}
                                width={30}
                                alt="" />
                            <a
                                className="sm:hover:text-white transition-colors"
                                href={"mailto:greenworld@green.com"}>
                                greenworld@green.com
                            </a>
                        </li>
                        <li className="flex items-center gap-2">
                            <Image
                                draggable={false}
                                loading="lazy"
                                className="h-auto"
                                src={finlandIcon}
                                width={30}
                                alt="" />
                            <address role="region">
                                {translate("contact.country")}
                            </address>
                        </li>
                    </ResourceList>
                </div>
                <Image
                    draggable={false}
                    loading="lazy"
                    className="h-auto m-auto md:m-0"
                    src={logoImage}
                    width={226}
                    alt="" />
            </div>
            <p className="mt-[76px] text-center p-6">
                {translate("developer.title")} &quot;
                <a
                    className="sm:hover:text-white transition-colors"
                    href={"https://www.linkedin.com/in/mahdi-sartipzadeh/"}
                    target="_blank"
                    rel="noopener noreferrer">
                    {translate("developer.name")}
                </a>
                &quot;
            </p>
        </footer >
    )
};
