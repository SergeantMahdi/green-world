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
import ContactSection from "@/components/contactSection/contactSection";
import PageHero from "@/components/pageHero/pageHero";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    const translate = await getTranslations({ locale, namespace: "Metadata" });

    return {
        title: translate("about.title"),
        description: translate("about.description"),
    };
}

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
        <>
            <section className=" h-[80vh] hero-background about-image text-white  page-section section-padding flex-col items-center gap-4">
                <PageHero
                    title={translate("hero.title")}
                    description={translate("hero.description")} />
            </section>
            <section className="page-section section-padding items-center ">
                <Spotlight
                    title={translate("story.title")}
                    description={translate("story.description")}
                    imageSrc={companyImage} />
            </section>
            <section className=" page-section section-padding h-[60vh] hero-background mission-image text-white flex-col items-center gap-4 ">
                <SectionHeader title={translate("mission.title")} description={translate("mission.description")} className="text-center" />
            </section>
            <section className="section-padding page-section">
                <div className=" max-w w-full vertical-gap">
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
            <section className=" page-section section-padding bg-primary-300 py-[76px]">
                <div className="bg-white px-8 py-10 rounded-lg shadow-lg flex items-center flex-col md:flex-row gap-6">
                    <SectionHeader title={translate("founder.title")} description={translate("founder.description")} className="max-w-[45ch]" />
                    <div className="relative image-size w-[464px] !h-[326px] rounded-lg overflow-hidden shadow-md">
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
        </>
    )
};
