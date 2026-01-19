import React, { use, useEffect } from 'react';
import './Profile.css';
import { FaPen, FaCube, FaUsers, FaWrench, FaSearch, FaUser, FaCog, FaBell, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';
import axios from 'axios';
import { useState } from 'react';

const ProfilePage = ({ currentUser }) => {
  const [user, setUser] = useState(currentUser || null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

useEffect(() => {
  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8000/api/user/information", {
        headers: { 
          Authorization: `Bearer ${token}`, 
          Accept: 'application/json',
        },
      });
      
      setUser(response.data.data);
      setHasError(false);
    } catch (error) {
      console.error("Fetch error:", error);
      setHasError(true);
    } finally {
      setLoading(false);
    }
  };
    fetchUserData();
  }, []);

  if (loading) return <div className="loading">Loading Profile...</div>;
  
  if (hasError) return (
    <div className="error-container">
      <p>Gagal memuat data profil. Pastikan URL API sudah benar.</p>
      <button onClick={() => window.location.reload()}>Coba Lagi</button>
    </div>
  );

  return (
    <div className="profile-page-wrapper">
      {/* SECTION 1: HEADER & BANNER */}
      <div className="banner-top">
        <div className="nav-top-bar">
          <div className="breadcrumb-area">
            <p>Pages / Profile</p>
            <h1>Profile</h1>
          </div>
          <div className="nav-right-area">
            <div className="search-wrapper">
              <FaSearch className="icon-s" />
              <input type="text" placeholder="Type here..." />
            </div>
            <div className="auth-links">
              <button className="btn-sign-in">
                <FaUser className="icon-user" /> Sign In
              </button>
              <FaCog className="icon-util" />
              <FaBell className="icon-util" />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: FLOATING PROFILE CARD */}
      <div className="profile-float-card">
        <div className="user-info-box">
          <div className="avatar-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330" 
              alt="Profile" 
              className="img-avatar"
            />
            <div className="btn-edit-avatar">
              <FaPen size={8} />
            </div>
          </div>
          <div className="user-text">
            {user ? (
            <>
                <h2>{user.full_name}</h2>
                <p>{user.email}</p>
              </>
            ) : (
              <p>Memuat data profil...</p>
            )}
          </div>
        </div>
        <div className="tab-menu">
          <button className="tab-btn active"><FaCube className="icon-tab" /> OVERVIEW</button>
          <button className="tab-btn"><FaUsers className="icon-tab" /> TEAMS</button>
          <button className="tab-btn"><FaWrench className="icon-tab" /> PROJECTS</button>
        </div>
      </div>

      {/* SECTION 3: BOTTOM GRID CONTENT */}
      <div className="profile-details-grid">
        <div className="info-card">
        <h3 className="card-main-title">Platform Settings</h3>
        
        <div className="settings-container">
            {/* Kelompok ACCOUNT */}
            <div className="settings-group">
            <span className="group-label">ACCOUNT</span>
            
            <div className="setting-row">
                <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider round"></span>
                </label>
                <span className="setting-text">Email me when someone follows me</span>
            </div>

            <div className="setting-row">
                <label className="switch">
                <input type="checkbox" />
                <span className="slider round"></span>
                </label>
                <span className="setting-text">Email me when someone answers on my post</span>
            </div>

            <div className="setting-row">
                <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider round"></span>
                </label>
                <span className="setting-text">Email me when someone mentions me</span>
            </div>
            </div>

            {/* Kelompok APPLICATION */}
            <div className="settings-group">
            <span className="group-label">APPLICATION</span>
            
            <div className="setting-row">
                <label className="switch">
                <input type="checkbox" />
                <span className="slider round"></span>
                </label>
                <span className="setting-text">New launches and projects</span>
            </div>

            <div className="setting-row">
                <label className="switch">
                <input type="checkbox" />
                <span className="slider round"></span>
                </label>
                <span className="setting-text">Monthly product updates</span>
            </div>

            <div className="setting-row">
                <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider round"></span>
                </label>
                <span className="setting-text">Subscribe to newsletter</span>
            </div>
            </div>
        </div>
        </div>

        {/* Column 2: Profile Information */}
        <div className="info-card">
        <h3 className="card-information-title">Profile Information</h3>
        <p className="bio-description">
           {user.bio || "Hi, I'm using Purity UI Dashboard. This is my bio section where I can share a little bit about myself."}
        </p>
        <hr className="card-divider" />
        <div className="personal-details">
            <p><strong>Full Name:</strong> {user.full_name} </p>
            <p><strong>Mobile:</strong> {user.mobile_number} </p>
            <p><strong>Email:</strong> {user.email} </p>
            <p><strong>Location:</strong> {user.location} </p>
            
            <div className="social-row-container">
            <strong>Social Media:</strong>
            <div className="social-icons-cyan">
                <FaFacebook /> <FaTwitter /> <FaInstagram />
            </div>
            </div>
        </div>
        </div>

        {/* Column 3: Conversations */}
        <div className="info-card">
          <h3 className="card-title">Conversations</h3>
          <div className="convo-list">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="convo-item">
                <img src={`https://i.pravatar.cc/150?u=${item+20}`} alt="user" className="convo-img" />
                <div className="convo-info">
                  <h4>Esthera Jackson</h4>
                  <p>Hi! I need more informations...</p>
                </div>
                <button className="reply-text-btn">REPLY</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION: PROJECTS */}
      <div className="projects-section">
        <div className="projects-header">
          <h3 className="projects-main-title">Projects</h3>
          <p className="projects-subtitle">Architects design houses</p>
        </div>

        <div className="projects-grid">
          {/* Project Card #1 */}
          <div className="project-card">
            <div className="project-image-container">
              <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7" alt="Modern Project" />
            </div>
            <div className="project-content">
              <span className="project-number">Project #1</span>
              <h4 className="project-title">Modern</h4>
              <p className="project-desc">As Uber works through a huge amount of internal management turmoil.</p>
              <div className="project-footer">
                <button className="view-all-btn">VIEW ALL</button>
                <div className="team-avatars">
                  <img src="https://i.pravatar.cc/150?u=1" alt="t1" />
                  <img src="https://i.pravatar.cc/150?u=2" alt="t2" />
                  <img src="https://i.pravatar.cc/150?u=3" alt="t3" />
                </div>
              </div>
            </div>
          </div>

          {/* Project Card #2 */}
          <div className="project-card">
            <div className="project-image-container">
              <img src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c" alt="Scandinavian Project" />
            </div>
            <div className="project-content">
              <span className="project-number">Project #2</span>
              <h4 className="project-title">Scandinavian</h4>
              <p className="project-desc">Music is something that every person has his or her own specific opinion about.</p>
              <div className="project-footer">
                <button className="view-all-btn">VIEW ALL</button>
                <div className="team-avatars">
                  <img src="https://i.pravatar.cc/150?u=4" alt="t4" />
                  <img src="https://i.pravatar.cc/150?u=5" alt="t5" />
                  <img src="https://i.pravatar.cc/150?u=6" alt="t6" />
                </div>
              </div>
            </div>
          </div>

          {/* Project Card #3 */}
          <div className="project-card">
            <div className="project-image-container">
              <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571" alt="Minimalist Project" />
            </div>
            <div className="project-content">
              <span className="project-number">Project #3</span>
              <h4 className="project-title">Minimalist</h4>
              <p className="project-desc">Different people have different taste, and various types of music.</p>
              <div className="project-footer">
                <button className="view-all-btn">VIEW ALL</button>
                <div className="team-avatars">
                  <img src="https://i.pravatar.cc/150?u=7" alt="t7" />
                  <img src="https://i.pravatar.cc/150?u=8" alt="t8" />
                </div>
              </div>
            </div>
          </div>

          {/* Create New Project Card */}
          <div className="project-card create-new-card">
            <div className="create-content">
              <span className="plus-icon">+</span>
              <h4>Create a New Project</h4>
            </div>
          </div>
        </div>
        
        {/* Footer Copyright */}
        <footer className="page-footer">
          <p>© 2021, Made with ❤️ by <strong>Creative Tim</strong> & <strong>Simmmple</strong> for a better web</p>
          <div className="footer-links">
            <span>Creative Tim</span>
            <span>Simmmple</span>
            <span>Blog</span>
            <span>License</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default ProfilePage;