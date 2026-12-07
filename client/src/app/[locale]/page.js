import { getTranslations } from "next-intl/server";
import Image from "next/image";

export default async function Home({ params }) {

  const translate = await getTranslations("HomePage");
  return (
    <>
      <h1>{translate("hero.title")}</h1>
      <p>{translate("hero.description")}</p>
    </>
  );
}
