
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Registration } from "./pages/usercontroller/Registration.jsx";
import { Login } from "./pages/usercontroller/Loginstore.jsx";
import {ProductRegisterCard} from "./pages/Product/products.jsx"
import {AllProductCards} from "./pages/Product/Dashboard.jsx"
import Navbar from "./pages/nevbar.jsx";
import Home from "./pages/home.jsx";
import "./App.css";


function App() {
  return (
  <BrowserRouter>
  <Navbar />

  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/register" element={<Registration />} />
    <Route path="/login" element={<Login />} />
    <Route path="/ProductRegisterCard" element={<ProductRegisterCard />} />
    <Route path="/AllProductCards" element={<AllProductCards />} />
  </Routes>
</BrowserRouter>
  );
}

export default App;
