import { z } from "zod";

export const formSchema = z.object({
    fullname: z.string().trim().min(1, "Full name can't be empty"),
    email: z.string().trim().min(1, "Email can't be empty").pipe(
        z.string().email("Email is invalid")
    ),
    phone: z.string().trim().optional()
        .refine(
            (value) => {
                if (value === undefined || value === "") return true;
                return /^\+?[1-9\d][\d\s]*$/.test(value);
            },
            "Enter a valid phone number",
        )
        .transform((value) => {
            if (!value) return undefined;

            // Remove formatting and keep an optional leading plus.
            return value.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");
        })
        .refine(
            (value) => value === undefined ||
                (/^\+?[1-9]\d{9,12}$/.test(value)),
            "Enter a valid phone number",
        ),
    landSize: z.enum(["Large", "Small"]),
    landType: z.enum(["Farmland", "Hillside", "Burned area", "Other"]),
    country: z.string().trim().min(1, "Country can't be empty"),
    information: z.string().trim().min(1, "Include more information about your project")
})