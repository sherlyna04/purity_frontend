import React from "react";
import "./SignIn.css";
import { Link, useNavigate } from "react-router-dom";
import PurityLogo from "../assets/purity_logo.png";
import axios from "axios";
import { useState } from "react";

const SignIn = ({ onLogin }) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.post("http://localhost:8000/api/login", {
        email: email,
        password: password
      });

      if (response.data.access_token) {
        localStorage.setItem("token", response.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        if (onLogin) onLogin();
        navigate("/dashboard");  
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Gagal melakukan koneksi ke server";
      setError(errorMessage);
      alert(errorMessage);
    } 
  };

  return (
    <div className="signin-wrapper">
      {/* Header Nav (Floating) */}
      <nav className="signin-nav">
        <div className="nav-logo">
          <img src={PurityLogo} alt="Logo" className="logo"/>
          <span>PURITY UI DASHBOARD</span>
        </div>
        <div className="nav-links">
          <span className="nav-item">
            <i className="bi bi-box-fill nav-icon"/>
            DASHBOARD</span>
          <span className="nav-item">
            <i className="bi bi-person-fill nav-icon"/>
            PROFILE</span>
          <span className="nav-item">
            <i className="bi bi-person-circle nav-icon"/>
            SIGN UP</span>
          <span className="nav-item">
            <i className="bi bi-key-fill nav-icon"/>
            SIGN IN</span>
        </div>
        <button className="btn-download">Free Download</button>
      </nav>

      <div className="signin-container">
        {/* Kolom Kiri: Form */}
        <div className="signin-left">
          <div className="signin-box">
            <h1 className="welcome-text">Welcome Back</h1>
            <p className="subtitle">Enter your email and password to sign in</p>

            {error && <p style={{ color: "red", fontSize: "12px", marginBottom: "10px" }}>{error}</p>}
            <form className="signin-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Email</label>
                <input type="email" placeholder="Your email address"
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label>Password</label>
                <input type="password" placeholder="Your password"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="remember-me">
                <label className="switch">
                  <input type="checkbox" />
                  <span className="slider round"></span>
                </label>
                <span>Remember me</span>
              </div>
              <button type="submit" className="btn-submit">SIGN IN</button>
            </form>
            <p className="signup-redirect">
              Don't have an account? <Link to="/signup" className="teal-text">Sign up</Link>
            </p>
          </div>
        </div>

        {/* Kolom Kanan: Banner Teal */}
        <div className="signin-right">
          <div className="teal-banner">
            <div className="banner-logo">
              <div className="circle-logo">⚡</div>
              <h1>chakra</h1>
            </div>
          </div>
        </div>
      </div>

      <footer className="signin-footer">
        <p>@ 2021, Made with ❤️ by Creative Tim & Simmmple</p>
      </footer>
    </div>
  );
};

export default SignIn;