import express from 'express'
import cors from "cors"
import { getUser } from "./controller/accesscontroller/user.controller.js"

const app = express()

app.use(express.json());

app.use(cors({
  origin: "*",
  credentials: false,
}));

app.post("/api/test", (req, res) => {
  console.log(req.body)
  res.status(200).json({
    success: true,
    message: "Backend connected successfully",
  });
});



export default app