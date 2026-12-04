
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Home from "./pages/home.jsx";
import LoginForm from "./pages/login.jsx";
import RegisterForm from "./pages/register.jsx";
import Billing from "./pages/qrcode/Billing.jsx";
import Dashboard from "./pages/Product/Dashboard.jsx";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/2" element={<LoginForm />} />
        <Route path="/1" element={<RegisterForm />} />
        <Route path="/3" element={<Billing />} />
        <Route path="/4" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
