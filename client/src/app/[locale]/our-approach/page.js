import bgImage from "@/assets/images/our-approach-3.webp"
import Image from "next/image"
import { getTranslations } from "next-intl/server"
import "./ourApproachpage.css"

export default async function AboutPage(params) {
    const translate = await getTranslations("OurApproachPage");
    return (
        <main>
            <section className=" w-full h-[80vh] bg-image text-white flex flex-col justify-center items-center gap-4">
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
