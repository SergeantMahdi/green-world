import { getTranslations } from "next-intl/server"
import "./aboutpage.css"
import Spotlight from "@/components/spotlight/spotlight";
import companyImage from "@/assets/images/company-3.webp"
import samImage from "@/assets/images/people3.webp"
import sallyImage from "@/assets/images/people2.webp"
import davidImage from "@/assets/images/people1.webp"
import founderImage from "@/assets/images/founder.webp"


import SectionHeader from "@/components/sectionHeader/sectionHeader";
import Image from "next/image";
import ScrollableList from "@/components/cards/scrollableList";
import SpecialistCard from "@/components/cards/specialistCard";
import { lazy } from "react";
import ContactSection from "@/components/contactSection/contactSection";

const specialistsKeys = [
    {
        key: "specialist1",
        image: davidImage
    },
    {
        key: "specialist2",
        image: sallyImage
    },
    {
        key: "specialist3",
        image: samImage
    },
]

export default async function AboutPage() {
    const translate = await getTranslations("About");

    return (
        <main>
            <section className=" w-full h-[80vh] bg-image text-white flex flex-col justify-center items-center gap-4 section-padding">
                <h1 className="text-center font-semibold">
                    {translate("hero.title")}
                </h1>
                <p className="max-w-[75ch] text-center text-white/75">
                    {translate("hero.description")}
                </p>
            </section>
            <section className="flex justify-center items-center section-padding">
                <Spotlight
                    title={translate("story.title")}
                    description={translate("story.description")}
                    imageSrc={companyImage} />
            </section>
            <section className="w-full h-[60vh] mission-bg-image text-white flex flex-col justify-center items-center gap-4 section-padding">
                <SectionHeader title={translate("mission.title")} description={translate("mission.description")} className="text-center" />
            </section>
            <section className="section-padding flex justify-center">
                <div className=" max-w flex w-full flex-col gap-[76px]">
                    <SectionHeader
                        title={translate("specialists.title")}
                        description={translate("specialists.description")} />

                    <ScrollableList>
                        {specialistsKeys.map(person => (
                            <SpecialistCard
                                key={person.key}
                                title={translate(`specialists.people.${person.key}.name`)}
                                description={translate(`specialists.people.${person.key}.about`)}
                                imageSrc={person.image} />
                        ))}
                    </ScrollableList>
                </div>
            </section>
            <section className=" flex justify-center bg-(--primary-color-300) section-padding py-[76px] section-padding">
                <div className="bg-white px-8 py-10 rounded-lg shadow-lg flex items-center flex-col md:flex-row gap-6">
                    <SectionHeader title={translate("founder.title")} description={translate("founder.description")} className="max-w-[45ch]" />
                    <div className="relative image-size w-[464px] h-[464px] rounded-lg overflow-hidden shadow-md">
                        <Image
                            src={founderImage}
                            loading="lazy"
                            fill
                            sizes={"(min-width: 60.25rem) 464px, 100vw"}
                            className="w-auto h-auto object-center object-cover"
                            alt={translate("founder.title")}
                        />
                    </div>
                </div>
            </section>
            <section className="py-[76px] sm:py-[160px] section-padding ">
                <ContactSection
                    title={translate("contact.title")}
                    description={translate("contact.description")}
                    label={translate("contact.button")}
                    href={"/contact"} />
            </section>
        </main>
    )
};
