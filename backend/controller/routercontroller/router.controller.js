import express from "express"
import { LoginUser, Registration_store } from "../accesscontroller/user.controller.js"
import { authmiddleware } from "../../middleware/auth.middleware.js"
import {CreateProduct,GetProducts} from "../accesscontroller/store.product.controller.js"

const Router=express.Router()

Router.post("/Registerstor",Registration_store)
Router.post("/Storelogin",LoginUser)


Router.get("/products", authmiddleware,GetProducts);
Router.post("/products",authmiddleware, CreateProduct);


export {Router}