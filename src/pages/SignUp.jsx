import React from "react";
import "./SignUp.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PurityTealLogo from "../assets/purity_teal_logo.png";
import { ImportIcon } from "lucide-react";
import axios from "axios";


const SignUp = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null); 

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setErrorMessage(null);

  try {
    const response = await axios.post("http://localhost:8000/api/register", {
      full_name: formData.full_name,
      email: formData.email,
      password: formData.password,
    });

    const token = response.data.access_token;
    localStorage.setItem("token", token);

    alert("Registrasi Berhasil! Selamat datang.");

    navigate("/dashboard"); 

  } catch (err) {
    if (err.response?.data && typeof err.response.data === 'object') {
      const firstError = Object.values(err.response.data).flat()[0];
      setErrorMessage(firstError);
    }else{
      setErrorMessage(err.response?.data || "Terjadi kesalahan koneksi.");
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="signup-wrapper">
    <div className="signup-banner">
        <nav className="signup-nav">
        <div className="nav-logo">
          <img src={PurityTealLogo} alt="Logo" className="logo"/>
          PURITY UI DASHBOARD</div>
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
        <button className="btn-free">Free Download</button>
        </nav>

        <div className="banner-content">
        <h1>Welcome!</h1>
        <p>Use these awesome forms to login or create new account in your project for free.</p>
        </div>
    </div>
      <div className="signup-card">
        <h3>Register with</h3>
        
        <div className="social-icons">
          <div className="social-btn">
            <i className="bi bi-facebook" size={20} /></div>
          <div className="social-btn"><i className="bi bi-apple" size={20} /></div>
          <div className="social-btn"><i className="bi bi-google" size={20} /></div>
        </div>

        <p className="divider-text">or</p>

       <form className="signup-form" onSubmit={handleSubmit}>
          {errorMessage && (
            <div style={{ color: "red", fontSize: "12px", marginBottom: "10px", textAlign: "center" }}>
              {errorMessage}
            </div>
          )}

          <div className="input-group">
            <label>Name</label>
            <input 
              type="text" 
              name="full_name" 
              placeholder="Your full name" 
              onChange={handleChange}
              required 
            />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email"
              placeholder="Your email address" 
              onChange={handleChange}
              required 
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password"
              placeholder="Your password" 
              onChange={handleChange}
              required 
            />
          </div>

          <div className="remember-me">
            <label className="switch">
              <input type="checkbox" />
              <span className="slider round"></span>
            </label>
            <span>Remember me</span>
          </div>

          <button type="submit" className="btn-signup" disabled={loading}>
            {loading ? "REGISTERING..." : "SIGN UP"}
          </button>
        </form>

        <p className="footer-redirect">
          Already have an account? <Link to="/signin" className="teal-text">Sign in</Link>
        </p>
      </div>

      {/* Footer */}
      <footer className="signup-footer">
        <p>@ 2021, Made with ❤️ by Creative Tim & Simmmple</p>
        <div className="footer-links">
          <span>Creative Tim</span>
          <span>Simmmple</span>
          <span>Blog</span>
          <span>License</span>
        </div>
      </footer>
    </div>
  );
};

export default SignUp;