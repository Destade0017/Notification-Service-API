import mongoose from "mongoose";

export const connnectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`);
        console.log(`MONGODB database connected successfully, Host: ${connectionInstance.connection.host}`)
    } catch (error) {
        console.error(`Database Connection Failed:`, error.message);
        process.exist(1);
    }
}