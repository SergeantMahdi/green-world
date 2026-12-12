import { getTranslations } from "next-intl/server";
import { PrimaryButton, SecondaryButton } from "@/components/buttons/buttons";
import "./homepage.css"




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
    </main>
  );
}
