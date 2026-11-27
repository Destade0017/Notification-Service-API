import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    message: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
        enum: ["INFO", "SUCCESS", "ERROR"],
        default: "INFO",
    },
    isRead: {
        type: Boolean,
        default: false,
    },
});

export const Notification = mongoose.model("Notification", notificationSchema);