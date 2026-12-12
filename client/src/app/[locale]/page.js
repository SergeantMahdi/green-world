import { getTranslations } from "next-intl/server";
import "./homepage.css"
import Image from "next/image";
import ProcessItem from "@/components/processItems/processItem";
import examineImage from "@/assets/images/soil-examination.webp"
import mappingImage from "@/assets/images/map-land.webp"
import formulatingImage from "@/assets/images/formulating-seed-ball.webp"
import droneImage from "@/assets/images/disperse-with-drone.webp"
import ProcessList from "@/components/processItems/processList";
import { PrimaryButton, SecondaryButton } from "@/components/buttons/buttons";


const steps = [
  {
    key: "step1",
    image: examineImage,
  },
  {
    key: "step2",
    image: mappingImage,
  },
  {
    key: "step3",
    image: formulatingImage,
  },
  {
    key: "step4",
    image: droneImage,
  }
]


export default async function Home() {
  const translate = await getTranslations("HomePage");

  return (
    <main
      className="flex flex-col gap-(--gap-items-phone) sm:gap-(--gap-items-desktop)">
      <section
        className=" section-padding flex flex-col justify-center items-center gap-4 text-white h-screen w-full bg-image">
        <h1
          className="text-center font-semibold ">
          {translate("hero.title")}
        </h1>
        <p className="max-w-[75ch] text-center text-white/75">
          {translate("hero.description")}
        </p>
        <div
          dir="ltr"
          className="flex flex-col sm:flex-row w-full sm:w-auto items-center gap-8">
          <PrimaryButton
            href="/contact">
            {translate("hero.contact")}
          </PrimaryButton>

          <SecondaryButton
            href="/our-approach"
            icon={true}
            hover={true}
            iconColor="white"
          >
            {translate("hero.approach")}
          </SecondaryButton>
        </div>
      </section>

      <section
        className="flex flex-col w-full justify-center items-center gap-(--gap-items-phone) section-padding ">
        <div className="flex-col step-md:flex-row w-full flex justify-between max-w sm:px-(--paddingX-phone)">
          <div>
            <h2 className="mb-4">
              {translate("process.title")}
            </h2>
            <p className="max-w-[75ch]">
              {translate("process.description")}
            </p>
          </div>
          <SecondaryButton
            href="/our-approach"
            icon={true}
            hover={false}
            iconColor="black">
            {translate("hero.approach")}
          </SecondaryButton>
        </div>

        <ProcessList>
          {steps.map((item) => (
            <ProcessItem
              key={item.key}
              count={translate(`process.steps.${item.key}.counter`)}
              title={translate(`process.steps.${item.key}.title`)}
              description={translate(`process.steps.${item.key}.description`)}
              imageSrc={item.image} />
          ))
          }
        </ProcessList>
      </section>
    </main>
  );
}
