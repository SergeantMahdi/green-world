import { getTranslations } from "next-intl/server"
import "./aboutpage.css"
import Spotlight from "@/components/spotlight/spotlight";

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

        </main>
    )
};
