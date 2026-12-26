import mongoose, { Schema } from "mongoose";

const Contact = new Schema({
    fullname: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        toLowerCase: true,
    },
    phone: {
        type: String,
        required: false,    // Optional
    },
    landSize: {
        type: String,
        enum: ["Large", "Small"],
        required: true
    },
    landType: {
        type: String,
        enum: ["Farmland", "Hillside", "Burned area", "Other"],
        required: true
    },
    country: {
        type: String,
        required: true,
    },
    information: {
        type: String,
        required: true,
    }
})

export default mongoose.models.Contacts || mongoose.model('Contacts', Contact);