import { Routes, Route } from "react-router-dom";
import Login from "./pages/login/Login";
import Home from "./pages/home/Home";
import TopNav from "./comp/topNav/TopNav";
import Employees from "./pages/employee/Employees";

import ProtectedRoute from "./comp/routes/ProtectedRoute";
// import Read from "./comp/crud/Read";
// import EmployeeCard from "./comp/employeeCard/EmployeeCard";

export default function App() {
  return (
    <div>
      <TopNav />
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route
          path="/employees"
          element={
            <ProtectedRoute>
              <Employees />
            </ProtectedRoute>
          }
        />
        {/* <Route path="/employee/:id" element="" /> */}
      </Routes>
    </div>
  );
}
