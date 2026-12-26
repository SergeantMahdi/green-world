"use client"
import { useActionState, useEffect } from "react"
import { Input, TextArea } from "@/components/inputs/inputs";
import { NOInput } from "@/components/inputs/noInput";
import DropdownInput from "@/components/inputs/dropdownInput";
import SubmitButton from "@/components/inputs/buttons";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

export default function Form({ action }) {

    const [state, formAction, isPending] = useActionState(action, {});

    useEffect(() => {
        if (state?.success === true)
            toast.success(state?.message);
        else if (state?.success === false)
            toast.error(state?.message)


    }, [state])

    const translate = useTranslations("Contact");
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
        <form
            action={formAction}
            className="w-full flex flex-col gap-3">
            <Input
                name="fullname"
                label={translate("inputs.name.label")}
                placeholder={translate("inputs.name.placeholder")}
                error={state?.errors?.fullname}
                defaultValue={state?.value?.fullname}
            />
            <Input
                name="email"
                label={translate("inputs.email.label")}
                placeholder={translate("inputs.email.placeholder")}
                error={state?.errors?.email}
                defaultValue={state?.value?.email}
            />
            <NOInput
                name="phone"
                label={translate("inputs.phone.label")}
                notFoundError={translate("inputs.phone.notFound")}
                placeholder={translate("inputs.phone.placeholder")}
                error={state?.errors?.phone}
                defaultValue={{ phone: state?.value?.phone, phoneCode: state?.value?.phoneCode }}
            />
            <DropdownInput
                name={"landSize"}
                options={landSizeOptions}
                label={translate("inputs.landSize.label")}
                error={state?.errors?.landSize}
                defaultValue={state?.value?.landSize}
            />
            <DropdownInput
                name={"landType"}
                options={landTypeOptions}
                label={translate("inputs.landType.label")}
                error={state?.errors?.landType}
                defaultValue={state?.value?.landType}
            />
            <Input
                name="country"
                label={translate("inputs.country.label")}
                placeholder={translate("inputs.country.placeholder")}
                error={state?.errors?.country}
                defaultValue={state?.value?.country}

            />
            <TextArea
                name="information"
                label={translate("inputs.about.label")}
                placeholder={translate("inputs.about.placeholder")}
                error={state?.errors?.information}
                defaultValue={state?.value?.information}
            />
            <SubmitButton disabled={isPending}>
                {translate(`button.${!isPending ? `submit` : "pending"}`)}
            </SubmitButton>
        </form>)

};
