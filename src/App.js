import React from "react";
import {
  Routes,
  Route,
  useLocation,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Order from "./pages/Order";
import OrderTracking from "./pages/OrderTracking";
import Login from "./pages/Login";

function AppLayout() {
  const location = useLocation();

  const showSidebar = [
    "/dashboard",
    "/admin",
    "/orders",
    "/tracking"
  ].includes(location.pathname);

  return (
    <>
      <Navbar />

      <div style={{ display: "flex", minHeight: "90vh" }}>

        {showSidebar && <Sidebar />}

        <div style={{ flex: 1, minWidth: 0 }}>

          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/admin" element={<Admin />} />

            <Route path="/orders" element={<Order />} />

            <Route path="/tracking" element={<OrderTracking />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

        </div>
      </div>
    </>
  );
}

function App() {
  return <AppLayout />;
}

export default App;