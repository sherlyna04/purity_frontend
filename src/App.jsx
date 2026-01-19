import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import Billing from "./pages/Billing";
import Profile from "./pages/Profile";
import Tables from "./pages/Tables"; 
import 'bootstrap-icons/font/bootstrap-icons.css';
import "./index.css";
import { useState } from "react";

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/signin" />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />

      <Route 
        path="/dashboard" 
        element={
          <div className="app-layout">
            <Sidebar />
            <main className="main-content">
              <Dashboard />
            </main>
          </div>
        } 
      />

      <Route 
        path="/tables" 
        element={
          <div className="app-layout">
            <Sidebar />
            <main className="main-content">
              <Tables />
            </main>
          </div>
        } 
      />

      <Route 
        path="/billing" 
        element={
          <div className="app-layout">
            <Sidebar />
            <main className="main-content">
              <Billing />
            </main>
          </div>
        } 
      />

      <Route 
        path="/profile" 
        element={
          <div className="app-layout">
            <Sidebar />
            <main className="main-content">
              <Profile />
            </main>
          </div>
        } 
      />

      <Route path="*" element={<Navigate to="/signin" />} />
    </Routes>
  );
}

export default App;