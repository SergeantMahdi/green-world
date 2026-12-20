import { getTranslations } from "next-intl/server";
import "./homepage.css"
import teamImage from "@/assets/images/team-work-3.webp"
import ProcessItem from "@/components/process/processItem";
import examineImage from "@/assets/images/soil-examination.webp"
import mappingImage from "@/assets/images/map-land.webp"
import formulatingImage from "@/assets/images/formulating-seed-ball.webp"
import droneImage from "@/assets/images/disperse-with-drone.webp"
import ProcessList from "@/components/process/processList";
import { PrimaryButton, ActionButton } from "@/components/buttons/buttons";
import SectionHeader from "@/components/sectionHeader/sectionHeader";
import { FeatureList, FeatureItem } from "@/components/feature/feature";
import Spotlight from "@/components/spotlight/spotlight";
import ContactSection from "@/components/contactSection/contactSection";
import PageHero from "@/components/pageHero/pageHero";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const translate = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: translate("home.title"),
    description: translate("home.description"),
  };
}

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
];

const featureKeys = [
  "feature1",
  "feature2",
  "feature3",
  "feature4",
]


export default async function Home() {
  const translate = await getTranslations("HomePage");

  return (
    <>
      <section
        className="gap-4 text-white h-screen flex-col items-center page-section section-padding hero-background home-image">
        <PageHero
          title={translate("hero.title")}
          description={translate("hero.description")} />
        <div
          dir="ltr"
          className="flex flex-col sm:flex-row w-full sm:w-auto items-center gap-8">
          <PrimaryButton
            href="/contact">
            {translate("hero.contact")}
          </PrimaryButton>

          <ActionButton
            href="/our-approach"
            icon={true}
            hover={true}
            iconColor="white"
          >
            {translate("hero.approach")}
          </ActionButton>
        </div>
      </section>

      <section
        className=" items-center page-section vertical-gap section-padding ">
        <div className="flex-col md:flex-row w-full flex justify-between max-w ">
          <SectionHeader
            title={translate("process.title")}
            description={translate("process.description")}
          />
          <ActionButton
            href="/our-approach"
            icon={true}
            hover={false}
            iconColor="black">
            {translate("hero.approach")}
          </ActionButton>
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

      <section className="bg-primary-300 page-section section-padding py-[76px]">
        <div className="max-w w-full vertical-gap">
          <SectionHeader
            title={translate("feature.title")}
            description={translate("feature.description")} />

          <div className="flex flex-col md:flex-row justify-between rounded-xl overflow-hidden shadow-md">
            <FeatureList
              title={translate("feature.drone.title")}
              variant="light">
              {
                featureKeys.map(item => (
                  <FeatureItem
                    key={item}
                    text={translate(`feature.drone.${item}`)} />
                ))
              }
            </FeatureList>
            <FeatureList
              title={translate("feature.seedBall.title")}
              variant="green">
              {
                featureKeys.map(item => (
                  <FeatureItem
                    key={item}
                    text={translate(`feature.seedBall.${item}`)} />
                ))
              }
            </FeatureList>
          </div>
        </div>
      </section>

      <section
        className="items-center page-section section-padding">
        <Spotlight
          title={translate("team.title")}
          description={translate("team.description")}
          imageSrc={teamImage}
          action={{ href: "/about", label: translate("team.button") }}
        />
      </section>

      <section className="bg-primary-300 py-[76px] sm:py-[160px] section-padding ">
        <ContactSection
          title={translate("contact.title")}
          description={translate("contact.description")}
          href="/contact"
          label={translate("contact.button")} />
      </section>
    </>
  );
}
