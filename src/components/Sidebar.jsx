import React from "react";
import { NavLink } from "react-router-dom"; 
import { Home, BarChart2, CreditCard, User, Rocket, HelpCircle } from "lucide-react";
import "./Sidebar.css";

const Sidebar = () => {
  const menuItems = [
    { icon: <Home size={18} />, label: "Dashboard", path: "/dashboard" },
    { icon: <BarChart2 size={18} />, label: "Tables", path: "/tables" },
    { icon: <CreditCard size={18} />, label: "Billing", path: "/billing" },
    { icon: <Rocket size={18} />, label: "RTL", path: "/rtl" },
  ];

  const accountItems = [
    { icon: <User size={18} />, label: "Profile", path: "/profile" },
    { icon: <Rocket size={18} />, label: "Sign In", path: "/signin" },
    { icon: <HelpCircle size={18} />, label: "Sign Up", path: "/signup" },
  ];

  return (
    <aside className="sidebar-container">
      <div className="sidebar-header">
        <div className="logo-section">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">PURITY UI DASHBOARD</span>
        </div>
        <hr className="separator" />
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <NavLink 
            key={index} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          >
            {({ isActive }) => (
              <>
                <div className={`icon-box ${isActive ? "active" : ""}`}>
                  {item.icon}
                </div>
                <span className="nav-label">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}

        <h3 className="nav-section-title">ACCOUNT PAGES</h3>

        {accountItems.map((item, index) => (
          <NavLink 
            key={index} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          >
            {({ isActive }) => (
              <>
                <div className={`icon-box ${isActive ? "active" : ""}`}>
                  {item.icon}
                </div>
                <span className="nav-label">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Help Card tetap sama */}
      <div className="sidebar-help-card">
        <div className="help-icon-box">
          <HelpCircle size={20} color="white" />
        </div>
        <h4>Need help?</h4>
        <p>Please check our docs</p>
        <button className="btn-docs">DOCUMENTATION</button>
      </div>
    </aside>
  );
};

export default Sidebar;