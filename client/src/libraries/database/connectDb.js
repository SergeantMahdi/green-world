import mongoose from "mongoose";
import colors from "colors";
import { AppError } from "@/utilities/appError";
const DB_URL = process.env.DB_URL;

mongoose.connection.on("connected", () => {
    console.log(colors.green("[Database]: the database is live"));
})

mongoose.connection.on("disconnected", () => {
    console.log(colors.red("[Database]: the database is disconnected"));
})


export default async function connectDb() {
    if (!DB_URL) {
        throw new AppError("[Mongoose]: Database URL isn't provided", "DB_FAILURE");
    }

    await mongoose.connect(DB_URL);
    return mongoose;
}