import { createContact } from "@/repositories/contact.repository";
import { AppError } from "@/utilities/appError";

export async function submitContact(data) {
    try {
        const contact = await createContact({ ...data })

        if (!contact)
            return false;
        return true;
    } catch (error) {
        throw new AppError(error, "SERVER_ERROR");
    }
}