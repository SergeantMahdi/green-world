import instagramIcon from "@/assets/icons/instagram.png"
import linkedinIcon from "@/assets/icons/linkedin.png"
import Image from "next/image"

const imageSize = {
    width: 40,
    height: 40,
}

export default function SocialMediaLinks({ className = "flex flex-row gap-8" }) {
    return (
        <div className={className}>
            <a href="https://instagram.com/sgt.matthew_" target="_blank" rel="noopener noreferrer">
                <Image src={instagramIcon} width={imageSize.width} height={imageSize.height} alt="Instagram" />
            </a>
            <a href="https://www.linkedin.com/in/mahdi-sartipzadeh/" target="_blank" rel="noopener noreferrer">
                <Image src={linkedinIcon} width={imageSize.width} height={imageSize.height} alt="Linkedin" />
            </a>
        </div>
    )
};
