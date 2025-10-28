import { Routes, Route } from "react-router-dom";
import Login from "./pages/login/Login";
import Home from "./pages/home/Home";
import Employy from "./pages/employy/Employy";
import TopNav from "./comp/topNav/TopNav";

export default function App() {
  return (
    <div>
      <TopNav/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/employy" element={<Employy />} />
        </Routes>
    </div>
  );
}
