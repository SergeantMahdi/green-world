import { Input, TextArea } from "@/components/inputs/inputs";
import SectionHeader from "@/components/sectionHeader/sectionHeader";
import { getTranslations } from "next-intl/server";
import { NOInput } from "../../../components/inputs/noInput";
import Image from "next/image";
import formImage from "@/assets/images/form-2.webp"
import DropdownInput from "@/components/inputs/dropdownInput";
import SubmitButton from "@/components/inputs/buttons";
import SocialMediaLinks from "@/components/socialMediaLinks/socialMediaLinks";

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
    const landSizeOptions = [
        {
            key: "Large",
            label: translate("inputs.landSize.options.option1")

        },
        {
            key: "Small",
            label: translate("inputs.landSize.options.option2")

        },
    ]

    const landTypeOptions = [
        {
            key: "Farmland",
            label: translate("inputs.landType.options.option1"),
        },
        {
            key: "Hillside",
            label: translate("inputs.landType.options.option2"),
        }, {
            key: "Burned area",
            label: translate("inputs.landType.options.option3"),
        }, {
            key: "Other",
            label: translate("inputs.landType.options.option4"),
        },
    ]
    return (
        <section className="section-padding  w-full flex justify-center items-center my-40">
            <SocialMediaLinks
                className="sticky md:min-2xl:fixed top-1/2 right-0 md:flex flex-col gap-3 px-4 hidden" />
            <div className="max-w w-full vertical-gap">

                <SectionHeader
                    title={translate("title")}
                    description={translate("description")} />

                <div
                    dir="ltr"
                    className=" max-w-[1264px] shadow-lg flex flex-col-reverse md:flex-row gap-6 bg-primary-300 p-4 md:p-6 rounded-lg">
                    <form
                        action=""
                        className="w-full flex flex-col gap-3">
                        <Input
                            name="fullname"
                            label={translate("inputs.name.label")}
                            placeholder={translate("inputs.name.placeholder")}
                        />
                        <Input
                            name="email"
                            label={translate("inputs.email.label")}
                            placeholder={translate("inputs.email.placeholder")}
                        />
                        <NOInput
                            name="phone"
                            label={translate("inputs.phone.label")}
                            notFoundError={translate("inputs.phone.notFound")}
                            placeholder={translate("inputs.phone.placeholder")}
                        />
                        <DropdownInput
                            name={"landSize"}
                            options={landSizeOptions}
                            label={translate("inputs.landSize.label")}
                        />
                        <DropdownInput
                            name={"landType"}
                            options={landTypeOptions}
                            label={translate("inputs.landType.label")}
                        />
                        <Input
                            name="country"
                            label={translate("inputs.country.label")}
                            placeholder={translate("inputs.country.placeholder")}
                        />
                        <TextArea
                            name="information"
                            label={translate("inputs.about.label")}
                            placeholder={translate("inputs.about.placeholder")}
                        />
                        <SubmitButton>
                            {translate(`button.${`submit`}`)}
                        </SubmitButton>
                    </form>
                    <div className="w-full relative aspect-[2/1] rounded-lg overflow-hidden">
                        <Image src={formImage}
                            fill
                            sizes="(max-width: 60rem) 564px"
                            loading="eager"
                            className="object-cover aspect-[2/1] h-auto object-center" alt="" />
                    </div>
                </div>
            </div>
        </section>
    )

};
