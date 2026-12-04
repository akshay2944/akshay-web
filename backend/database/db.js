import mongoose from "mongoose";
import app from "../server.js";

const dbconnection = async () => {
    try {
        await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log("DB connected successfully");
        if(dbconnection){
            console.log("database")
        }

        app.listen(8001, () => {
            console.log("App running on port 8001");
        });

    } catch (error) {
        console.log("DB not connected");
        console.error(error);
        process.exit(1);
    }
};

export default dbconnection;
