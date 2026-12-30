"use client"
import { useActionState, useEffect } from "react"
import { Input, TextArea } from "@/features/contact/components/inputs";
import { NOInput } from "@/features/contact/components/noInput";
import DropdownInput from "@/features/contact/components/dropdownInput";
import SubmitButton from "@/features/contact/components/buttons";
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

    const errors = {
        name: state?.errors?.fullname ? translate(`inputs.name.errors.${state?.errors?.fullname}`) : null,
        email: state?.errors?.email ? translate(`inputs.email.errors.${state?.errors?.email}`) : null,
        phone: state?.errors?.phone ? translate(`inputs.phone.errors.${state?.errors?.phone}`) : null,
        landSize: state?.errors?.landSize ? state?.errors?.landSize : null,
        landType: state?.errors?.landType ? state?.errors?.landSize : null,
        country: state?.errors?.country ? translate(`inputs.country.errors.${state?.errors?.country}`) : null,
        information: state?.errors?.information ? translate(`inputs.about.errors.${state?.errors?.information}`) : null,
    }

    return (
        <form
            action={formAction}
            className="w-full flex flex-col gap-3">
            <Input
                name="fullname"
                label={translate("inputs.name.label")}
                placeholder={translate("inputs.name.placeholder")}
                error={errors.name}
                defaultValue={state?.value?.fullname}
            />
            <Input
                name="email"
                label={translate("inputs.email.label")}
                placeholder={translate("inputs.email.placeholder")}
                error={errors.email}
                defaultValue={state?.value?.email}
            />
            <NOInput
                name="phone"
                label={translate("inputs.phone.label")}
                notFoundError={translate("inputs.phone.notFound")}
                placeholder={translate("inputs.phone.placeholder")}
                error={errors.phone}
                defaultValue={{ phone: state?.value?.phone, phoneCode: state?.value?.phoneCode }}
                optional={translate("inputs.optional")}
            />
            <DropdownInput
                name={"landSize"}
                options={landSizeOptions}
                label={translate("inputs.landSize.label")}
                error={errors.landSize}
                defaultValue={state?.value?.landSize}
            />
            <DropdownInput
                name={"landType"}
                options={landTypeOptions}
                label={translate("inputs.landType.label")}
                error={errors.landType}
                defaultValue={state?.value?.landType}
            />
            <Input
                name="country"
                label={translate("inputs.country.label")}
                placeholder={translate("inputs.country.placeholder")}
                error={errors.country}
                defaultValue={state?.value?.country}

            />
            <TextArea
                name="information"
                label={translate("inputs.about.label")}
                placeholder={translate("inputs.about.placeholder")}
                error={errors.information}
                defaultValue={state?.value?.information}
            />
            <SubmitButton disabled={isPending}>
                {translate(`button.${!isPending ? `submit` : "pending"}`)}
            </SubmitButton>
        </form>)

};
