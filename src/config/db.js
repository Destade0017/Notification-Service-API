import mongoose from "mongoose";

export const connnectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`)
    } catch (error) {
        
    }
}