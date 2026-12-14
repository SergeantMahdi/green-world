import { getTranslations } from "next-intl/server"
import "./ourApproachpage.css"
import Spotlight from "@/components/spotlight/spotlight";
import seedBallImage from "@/assets/images/clay-seed-balls.webp"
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
            <section className="flex justify-center items-center">
                <Spotlight title={translate("seedBall.title")} description={translate("seedBall.description")} imageSrc={seedBallImage} />
            </section>
        </main>
    )

};
