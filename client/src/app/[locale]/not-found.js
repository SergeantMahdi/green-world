import { PrimaryButton } from "@/components/buttons/buttons";
import { getTranslations } from "next-intl/server";

export default async function NotFoundPage() {
    const translate = await getTranslations("NotFound");
    return (
        <main className="section-padding z-1001 py-9 min-h-[90vh] flex flex-col justify-center items-center bg-(--background-color) ">
            <h1 className="text-center">
                {translate("title")}
            </h1>
            <PrimaryButton href="/">{translate("button")}</PrimaryButton>
        </main>
    )

};
