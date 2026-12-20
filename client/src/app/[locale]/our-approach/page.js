import { getTranslations } from "next-intl/server"
import "./ourApproachpage.css"
import Spotlight from "@/components/spotlight/spotlight";
import seedBallImage from "@/assets/images/clay-seed-balls.webp";
import weatherImage from "@/assets/images/cold-weather-2.webp";
import animalImage from "@/assets/images/wildlife.webp";
import insectImage from "@/assets/images/insects.webp";
import SectionHeader from "@/components/sectionHeader/sectionHeader";
import Card from "@/components/cards/cards";
import ContactSection from "@/components/contactSection/contactSection";
import PageHero from "@/components/pageHero/pageHero";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    const translate = await getTranslations({ locale, namespace: "Metadata" });

    return {
        title: translate("approach.title"),
        description: translate("approach.description"),
    };
}

const seedFeatureKeys = [
    {
        key: "feature1",
        imageSrc: weatherImage
    },
    {
        key: "feature2",
        imageSrc: animalImage
    },
    {
        key: "feature3",
        imageSrc: insectImage
    }
]

const formulationFactorKeys = [
    {
        key: "factor1",
    },
    {
        key: "factor2",
    },
    {
        key: "factor3",
    },
    {
        key: "factor4",
    },
    {
        key: "factor5",
    },
]

export default async function AboutPage(params) {
    const translate = await getTranslations("OurApproachPage");
    return (
        <>
            <section className="page-section section-padding h-[80vh] hero-background approach-image text-white flex-col items-center gap-4">
                <PageHero
                    title={translate("hero.title")}
                    description={translate("hero.description")} />
            </section>
            <section className="page-section section-padding items-center">
                <Spotlight title={translate("seedBall.title")} description={translate("seedBall.description")} imageSrc={seedBallImage} />
            </section>
            <section className=" page-section section-padding bg-primary-300 py-[76px]">
                <div className="vertical-gap max-w">
                    <SectionHeader title={translate("seedSurvival.title")} description={translate("seedSurvival.description")} />
                    <ul className="grid md:grid-cols-2 md:grid-cols-3 gap-6 justify-items-center">
                        {
                            seedFeatureKeys.map(item => (
                                <li key={item.key}>
                                    <Card imageSrc={item.imageSrc} title={translate(`seedSurvival.features.${item.key}.title`)} description={translate(`seedSurvival.features.${item.key}.description`)} />
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </section>
            <section className="page-section section-padding sm:py-[76px]">
                <div className="flex flex-col md:flex-row justify-between items-center w-full max-w gap-6">
                    <SectionHeader
                        title={translate("formulation.title")}
                        description={translate("formulation.description")} />

                    <ul className="flex flex-wrap flex-col sm:flex-row w-full sm:max-w-[500px] gap-1">
                        {
                            formulationFactorKeys.map(item => (
                                <li
                                    className="bg-(--primary-color-900) w-full flex-1 rounded-lg shadow-md text-center px-9 py-4"
                                    key={item.key}>
                                    {translate(`formulation.factors.${item.key}`)}
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </section>
            <section className="bg-primary-300 py-[76px] sm:py-[160px] section-padding ">
                <ContactSection
                    title={translate("contact.title")}
                    description={translate("contact.description")}
                    label={translate("contact.button")}
                    href={"/contact"} />
            </section>
        </>
    )

};
