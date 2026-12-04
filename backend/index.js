import app from "./server.js"
import dbconnection from "./database/db.js"
import { configDotenv } from "dotenv"

configDotenv()

if(dbconnection){
    app.listen(8001, () => {
        console.log("App running on port 8001");
    });
}
