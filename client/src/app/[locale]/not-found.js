import { PrimaryButton } from "@/components/buttons/buttons";
import { getTranslations } from "next-intl/server";

export default async function NotFoundPage() {
    const translate = await getTranslations("NotFound");
    return (
        <div className="section-padding py-9 inset-border-2 min-h-[90vh] shadow-[inset_0_76px_0_0_var(--primary-color-500)] page-section vertical-gap items-center ">
            <h1 className="text-center">
                {translate("title")}
            </h1>
            <PrimaryButton href="/">{translate("button")}</PrimaryButton>
        </div>
    )

};
