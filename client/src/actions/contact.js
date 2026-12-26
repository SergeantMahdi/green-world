"use server"
import { headers } from 'next/headers';
import { submitContact } from "@/services/contact.service";
import { formSchema } from "@/utilities/zod.validation"
import { z } from "zod"
import { contactFormLimiter } from '@/libraries/rateLimiter/rateLimiter';
import { getClientIp } from '@/utilities/getClientIp';
export async function saveContactSubmission(prevState, formData) {


    const clientIp = await getClientIp();
    if (!clientIp && process.env.NODE_ENV === "production") {
        return { success: false, message: "The server can't process your request" };
    }
    const { success } = await contactFormLimiter.limit(`contact-form:${clientIp}`);
    if (!success) {
        return {
            success: false,
            message: 'You have submitted this form too many times. Please wait for 5 minutes.',
        };
    }

    const data = {
        fullname: formData.get("fullname"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        phoneCode: formData.get("phoneCode"),
        landSize: formData.get("landSize"),
        landType: formData.get("landType"),
        country: formData.get("country"),
        information: formData.get("information"),
    }
    const phoneNumber = data.phone && data.phone.length !== 0 ? `${data.phoneCode}${data.phone.trim().replace(/\s+/g, " ")}` : "";
    const validationResult = formSchema.safeParse({ ...data, phone: phoneNumber });

    if (!validationResult.success) {
        return { value: { ...data }, errors: z.flattenError(validationResult.error).fieldErrors };
    }

    try {
        const submissionResult = await submitContact({ ...data, phone: phoneNumber });
        return { message: "Your form submitted successfully", success: true }
    } catch (error) {
        console.error("[Contact Form]: ", error);
        return { message: "Something went wrong", success: false };
    }

    return { success: true };
}