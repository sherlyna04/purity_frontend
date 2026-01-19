import "./Dashboard.css";
import { useState, useEffect } from "react";
import React from "react";
import axios from "axios";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Memanggil API Project yang sudah menyertakan relasi members dari Laravel
    axios.get("http://localhost:8000/api/projects")
      .then((response) => {
        // Mengambil array dari response.data.data sesuai struktur Controller Anda
        setProjects(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching projects:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="dashboard">
      <main className="main">
        <header className="topbar">
          <span>Pages / Dashboard</span>
          <div className="search-container">
            <i className="bi bi-search"></i>
            <input placeholder="Type here..." />
          </div>
        </header>

        {/* TOP STATS CARDS */}
        <section className="stats">
          <div className="stat">
            <div>
              <p>Today's Money</p>
              <div className="stat-value">
                <h3>$53,000</h3>
                <span className="up">+55%</span>
              </div>
            </div>
            <div className="stat-icon"><i className="bi bi-wallet2"></i></div>
          </div>
          <div className="stat">
            <div>
              <p>Today's Users</p>
              <div className="stat-value">
                <h3>2,300</h3>
                <span className="up">+5%</span>
              </div>
            </div>
            <div className="stat-icon"><i className="bi bi-globe"></i></div>
          </div>
          <div className="stat">
            <div>
              <p>New Clients</p>
              <div className="stat-value">
                <h3>+3,052</h3>
                <span className="down">-14%</span>
              </div>
            </div>
            <div className="stat-icon"><i className="bi bi-file-earmark-text"></i></div>
          </div>
          <div className="stat">
            <div>
              <p>Total Sales</p>
              <div className="stat-value">
                <h3>$173,000</h3>
                <span className="up">+8%</span>
              </div>
            </div>
            <div className="stat-icon"><i className="bi bi-cart3"></i></div>
          </div>
        </section>

        {/* INFO SECTION */}
        <section className="info-section">
          <div className="info-card">
            <div className="info-left">
              <span className="subtitle">Built by developers</span>
              <h3>Purity UI Dashboard</h3>
              <p>From colors, cards, typography to complex elements, you will find the full documentation.</p>
              <a href="#" className="read-more">Read more →</a>
            </div>
            <div className="info-right chakra-box">
              <div className="chakra-content">
                <div className="chakra-icon">⚡</div>
                <span>chakra</span>
              </div>
            </div>
          </div>
          <div className="info-card">
            <div className="rocket-card">
              <h3>Work with the Rockets</h3>
              <p>Wealth creation is an evolutionarily recent positive-sum game. It is all about who take the opportunity first.</p>
              <a href="#" className="read-more light">Read more →</a>
            </div>
          </div>
        </section>

        {/* PROJECTS & ORDERS SECTION */}
        <section className="projects-orders-container">
          {/* PROJECTS TABLE */}
          <div className="card projects-card">
            <div className="card-header">
              <div>
                <h4>Projects</h4>
                <p className="status-text">
                  <i className="bi bi-check-circle-fill" style={{ color: '#38a169' }}></i> 
                  <strong> {projects.length} Total</strong> projects
                </p>
              </div>
              <button className="menu-dot-btn"><i className="bi bi-three-dots-vertical"></i></button>
            </div>
            
            <div className="table-responsive">
              <table className="projects-table">
                <thead>
                  <tr>
                    <th>COMPANIES</th>
                    <th>MEMBERS</th>
                    <th>BUDGET</th>
                    <th>COMPLETION</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan="4" style={{ textAlign: 'center', padding: '30px' }}>Loading Project Data...</td></tr>
                  ) : (
                    projects.map((project) => (
                      <tr key={project.id}>
                        <td>
                          <div className="company-info">
                            {project.project_image_url ? (
                              <img src={project.project_image_url} alt="logo" className="project-logo-img" />
                            ) : (
                              <div className="project-icon-placeholder">
                                <i className="bi bi-kanban"></i>
                              </div>
                            )}
                            <span className="project-name-text">{project.project_name}</span>
                          </div>
                        </td>
                        <td>
                          {/* AVATAR GROUP DARI DATA PIVOT */}
                          <div className="avatar-group">
                            {project.members && project.members.length > 0 ? (
                              project.members.map((member, index) => (
                                <div 
                                  key={member.id} 
                                  className="avatar-circle" 
                                  title={member.full_name || member.name}
                                  style={{ 
                                    marginLeft: index === 0 ? '0' : '-10px',
                                    zIndex: 10 - index 
                                  }}
                                >
                                  {/* Menampilkan inisial jika tidak ada image */}
                                  {(member.full_name || member.name || "?").charAt(0).toUpperCase()}
                                </div>
                              ))
                            ) : (
                              <span className="no-members">No Members</span>
                            )}
                          </div>
                        </td>
                        <td className="budget-cell">
                          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(project.budget)}
                        </td>
                        <td>
                          <div className="completion-cell">
                            <span className="progress-text">{project.completion_percentage}%</span>
                            <div className="progress-bar-small">
                              <div 
                                className="fill" 
                                style={{ 
                                  width: `${project.completion_percentage}%`,
                                  backgroundColor: project.completion_percentage === 100 ? '#48bb78' : '#3182ce'
                                }}
                              ></div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* ORDERS OVERVIEW */}
          <div className="card orders-card">
            <h4>Orders overview</h4>
            <p className="trend-text"><span className="up">+30%</span> this month</p>
            <div className="timeline">
              {[
                { icon: "bi-bell-fill", color: "#38a169", title: "$2400, Design changes", time: "22 DEC 7:20 PM" },
                { icon: "bi-archive-fill", color: "#e53e3e", title: "New order #4219423", time: "21 DEC 11:21 PM" },
                { icon: "bi-cart-fill", color: "#3182ce", title: "Server Payments for April", time: "21 DEC 9:28 PM" },
                { icon: "bi-credit-card-2-back-fill", color: "#ed8936", title: "New card added for order #3210145", time: "20 DEC 3:52 PM" },
                { icon: "bi-unlock-fill", color: "#9f7aea", title: "Unlock packages for Development", time: "19 DEC 11:35 PM" },
              ].map((order, idx) => (
                <div className="timeline-item" key={idx}>
                  <div className="timeline-icon" style={{ color: order.color }}>
                    <i className={`bi ${order.icon}`}></i>
                  </div>
                  <div className="timeline-content">
                    <p className="timeline-title">{order.title}</p>
                    <p className="timeline-time">{order.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}