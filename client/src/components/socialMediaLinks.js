import instagramIcon from "@/assets/icons/instagram.png"
import linkedinIcon from "@/assets/icons/linkedin.png"
import emailIcon from "@/assets/icons/mail-white.svg"
import phoneIcon from "@/assets/icons/phone-white.svg"


import Image from "next/image"

const imageSize = {
    width: 40,
    height: 40,
}

const linksStyle = "transition-smooth md:hover:grayscale rounded-[100%] shadow-md"

export default function SocialMediaLinks({ className = "flex flex-row gap-8" }) {
    return (
        <div className={className}>
            <a
                className={linksStyle}
                href="https://instagram.com/sgt.matthew_"
                target="_blank" rel="noopener noreferrer">
                <Image src={instagramIcon} width={imageSize.width} height={imageSize.height} alt="Instagram" />
            </a>
            <a
                className={linksStyle}
                href="https://www.linkedin.com/in/mahdi-sartipzadeh/"
                target="_blank" rel="noopener noreferrer">
                <Image src={linkedinIcon} width={imageSize.width} height={imageSize.height} alt="Linkedin" />
            </a>
            <a
                className={`bg-(--primary-color-900) p-2  ${linksStyle}`}
                href={"mailto:greenworld@green.com"}>
                <Image src={emailIcon} width={imageSize.width - 16} height={imageSize.height} alt="Linkedin" />

            </a>
            <a
                className={`bg-(--primary-color-900) p-2  ${linksStyle}`}
                href={"tel:+000000000000"}>
                <Image src={phoneIcon} width={imageSize.width - 16} height={imageSize.height} alt="Linkedin" />

            </a>
        </div>
    )
};
