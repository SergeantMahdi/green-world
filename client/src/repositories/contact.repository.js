import connectDb from "@/libraries/database/connectDb";
import contactModel from "@/models/contact.model";
import { AppError } from "@/utilities/appError";
import { checkTextInputIsValid } from "@/utilities/utilities";

export async function createContact({ fullname, email, phone, landSize, landType, country, information }) {
    if (!checkTextInputIsValid(fullname)) {
        throw new AppError("[Repository]: fullname isn't provided", "INVALID_INPUT")
    } else if (!checkTextInputIsValid(email)) {
        throw new AppError("[Repository]: email isn't provided", "INVALID_INPUT")
    }
    else if (!checkTextInputIsValid(landSize)) {
        throw new AppError("[Repository]: landSize isn't provided", "INVALID_INPUT")
    }
    else if (!checkTextInputIsValid(landType)) {
        throw new AppError("[Repository]: landType isn't provided", "INVALID_INPUT")
    }
    else if (!checkTextInputIsValid(country)) {
        throw new AppError("[Repository]: country isn't provided", "INVALID_INPUT")
    }
    else if (!checkTextInputIsValid(information)) {
        throw new AppError("[Repository]: information isn't provided", "INVALID_INPUT")
    }

    try {
        await connectDb();

        const createdContact = await contactModel.create({
            fullname,
            email,
            phone,
            landSize,
            landType,
            country,
            information
        })
        return createdContact;
    }
    catch (error) {
        throw new AppError(error, "DB_FAILED")
    }
}