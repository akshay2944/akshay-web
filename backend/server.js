import express from 'express'
import cors from "cors"
import Router from './routeapis/rout.api.js'
import LoginUser from './controller/accesscontroller/user.controller.js'
const app = express()
app.use(express.json());

app.use(cors({
  origin: "*",
  credentials: false,
}));

app.post("/api/test", LoginUser);



export default app