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
                <Spotlight title={translate("seedBall.title")} description={translate("seedBall.description")} imageSrc={seedBallImage} />
            </section>
            <section className=" flex justify-center bg-(--primary-color-300) section-padding py-[76px] section-padding">
                <div className="flex flex-col justify-center max-w gap-[76px]">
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
            <section className="section-padding sm:py-[76px] w-full flex justify-center">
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
            <section className="bg-(--primary-color-300) py-[76px] sm:py-[160px] section-padding ">
                <ContactSection
                    title={translate("contact.title")}
                    description={translate("contact.description")}
                    label={translate("contact.button")}
                    href={"/contact"} />
            </section>
        </main>
    )

};
