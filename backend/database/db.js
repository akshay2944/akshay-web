import mongoose from "mongoose";
import app from "../server.js";

const dbconnection = async () => {
    try {
        await mongoose.connect(
            process.env.MONGO_URI
        );

    } catch (error) {
        console.log("DB not connected");
        console.error(error);
        process.exit(1);
    }
};

export default dbconnection;
