import { z } from "zod";

export const formSchema = z.object({
    fullname: z.string().trim().min(1, "emptyError"),
    email: z.string().trim().min(1, "emptyError").pipe(
        z.string().email("invalid")
    ),
    phone: z.string().trim().optional()
        .refine(
            (value) => {
                if (value === undefined || value === "") return true;
                return /^\+?[1-9\d][\d\s]*$/.test(value);
            },
            "invalid",
        )
        .transform((value) => {
            if (!value) return undefined;

            // Remove formatting and keep an optional leading plus.
            return value.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");
        })
        .refine(
            (value) => value === undefined ||
                (/^\+?[1-9]\d{9,12}$/.test(value)),
            "invalid",
        ),
    landSize: z.enum(["Large", "Small"]),
    landType: z.enum(["Farmland", "Hillside", "Burned area", "Other"]),
    country: z.string().trim().min(1, "emptyError"),
    information: z.string().trim().min(1, "emptyError")
})