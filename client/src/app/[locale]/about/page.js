import { getTranslations } from "next-intl/server"
import "./aboutpage.css"
import Spotlight from "@/components/spotlight/spotlight";
import companyImage from "@/assets/images/company-3.webp"
import SectionHeader from "@/components/sectionHeader/sectionHeader";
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
        </main>
    )
};
