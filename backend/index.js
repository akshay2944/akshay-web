import app from "./server.js"
import dbconnection from "./database/db.js"
import { configDotenv } from "dotenv"

configDotenv()

async function startServer() {
  try {
    await dbconnection();

    app.listen(8001, () => {
      console.log("App running on port 8001");
    });
  } catch (error) {
    console.error("Database connection failed:", error);
  }
}

startServer();