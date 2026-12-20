import axios from "axios";
import API from "./api.jsx";

const Registerapi = (data) => {
  return API.post("/api/Registerstor", data);
};

const Loginstore = (data)=>{
    return API.post('/api/Storelogin',data)
};

export {Registerapi,Loginstore}