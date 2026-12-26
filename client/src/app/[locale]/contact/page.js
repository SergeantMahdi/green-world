import SectionHeader from "@/components/sectionHeader/sectionHeader";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import formImage from "@/assets/images/form-2.webp"
import SocialMediaLinks from "@/components/socialMediaLinks/socialMediaLinks";
import Form from "@/app/[locale]/contact/form";
import { saveContactSubmission } from "@/actions/contact";

export async function generateMetadata({ params }) {
    const { locale } = await params;
    const translate = await getTranslations({ locale, namespace: "Metadata" });

    return {
        title: translate("contact.title"),
        description: translate("contact.description"),
    };

}


export default async function ContactPage() {
    const translate = await getTranslations("Contact");

    return (
        <section className="section-padding  w-full flex justify-center items-center my-40">

            <div className="max-w w-full vertical-gap">

                <SectionHeader
                    title={translate("title")}
                    description={translate("description")} />

                <div
                    dir="ltr"
                    className=" max-w-[1264px] shadow-lg flex flex-col-reverse md:flex-row gap-6 bg-primary-300 p-4 md:p-6 rounded-lg">
                    <Form action={saveContactSubmission} />
                    <div className="w-full relative aspect-[2/1] rounded-lg overflow-hidden">
                        <Image src={formImage}
                            fill
                            sizes="(max-width: 60rem) 564px"
                            loading="eager"
                            className="object-cover aspect-[2/1] h-auto object-center" alt="" />
                    </div>
                </div>
            </div>
            <SocialMediaLinks
                className="hidden md:min-2xl:fixed top-1/2 right-0 md:min-2xl:flex flex-col gap-3 px-4 hidden" />
        </section>
    )

};
