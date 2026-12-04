import api from "./instanc.jsx";

const Registerapi= async (userdata) => {
    await api.post("/api/user",userdata)
    
}





export {Registerapi}