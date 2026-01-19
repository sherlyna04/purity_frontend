import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Tables.css";

// Data untuk Authors Table
const authorsData = [
  { name: "Esthera Jackson", email: "esthera@simmmple.com", function: "Manager", dept: "Organization", status: "Online", employed: "14/06/21", img: "https://i.pravatar.cc/150?u=1" },
  { name: "Alexa Liras", email: "alexa@simmmple.com", function: "Programmer", dept: "Developer", status: "Offline", employed: "14/06/21", img: "https://i.pravatar.cc/150?u=2" },
  { name: "Laurent Michael", email: "laurent@simmmple.com", function: "Executive", dept: "Projects", status: "Online", employed: "14/06/21", img: "https://i.pravatar.cc/150?u=3" },
  { name: "Freduardo Hill", email: "freduardo@simmmple.com", function: "Manager", dept: "Organization", status: "Online", employed: "14/06/21", img: "https://i.pravatar.cc/150?u=4" },
  { name: "Daniel Thomas", email: "daniel@simmmple.com", function: "Programmer", dept: "Developer", status: "Offline", employed: "14/06/21", img: "https://i.pravatar.cc/150?u=5" },
  { name: "Mark Wilson", email: "mark@simmmple.com", function: "Designer", dept: "UI/UX Design", status: "Offline", employed: "14/06/21", img: "https://i.pravatar.cc/150?u=6" },
];

// Data untuk Projects Table (Baru)
const projectsData = [
  { logo: "bi-xbox", name: "Chakra Soft UI Version", budget: "$14,000", status: "Working", completion: 60, color: "#9f7aea" },
  { logo: "bi-plus-circle-fill", name: "Add Progress Track", budget: "$3,000", status: "Canceled", completion: 10, color: "#3182ce" },
  { logo: "bi-slack", name: "Fix Platform Errors", budget: "Not set", status: "Done", completion: 100, color: "#e53e3e" },
  { logo: "bi-spotify", name: "Launch our Mobile App", budget: "$32,000", status: "Done", completion: 100, color: "#38a169" },
  { logo: "bi-dropbox", name: "Add the New Pricing Page", budget: "$400", status: "Working", completion: 25, color: "#3182ce" },
];

export default function Tables() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:8000/api/projects")
      .then((response) => {
        setProjects(response.data.data); 
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching projects:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="tables-page-content">
      {/* AUTHORS TABLE */}
      <div className="table-card">
        <div className="table-header">
          <h3>Authors Table</h3>
        </div>
        <div className="table-responsive">
          <table className="purity-table">
            <thead>
              <tr>
                <th>AUTHOR</th>
                <th>FUNCTION</th>
                <th>STATUS</th>
                <th>EMPLOYED</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {authorsData.map((user, idx) => (
                <tr key={idx}>
                  <td>
                    <div className="user-info">
                      <img src={user.img} alt={user.name} className="avatar-img" />
                      <div>
                        <p className="user-name">{user.name}</p>
                        <p className="user-email">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <p className="bold-text">{user.function}</p>
                    <p className="sub-text">{user.dept}</p>
                  </td>
                  <td>
                    <span className={`status-badge ${user.status.toLowerCase()}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="bold-text">{user.employed}</td>
                  <td><button className="edit-link">Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PROJECTS TABLE (Data dinamis dari API) */}
      <div className="table-card mt-24">
        <div className="table-header">
          <h3>Projects</h3>
          <p className="sub-header-text">
            <i className="bi bi-check-circle-fill text-success"></i> <strong>{projects.length} Total</strong> projects
          </p>
        </div>
        <div className="table-responsive">
          <table className="purity-table">
            <thead>
              <tr>
                <th>COMPANIES</th>
                <th>BUDGET</th>
                <th>COMPLETION</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>Loading Projects...</td></tr>
              ) : (
                projects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <div className="project-info">
                        {project.project_image_url ? (
                            <img src={project.project_image_url} alt="logo" style={{width: '24px', marginRight: '10px'}} />
                        ) : (
                            <i className="bi bi-kanban" style={{ color: "#2ec4b6", marginRight: '10px' }}></i>
                        )}
                        <span className="bold-text">{project.project_name}</span>
                      </div>
                    </td>
                    <td className="bold-text">
                        {project.budget 
                            ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(project.budget)
                            : 'Not set'}
                    </td>
                    <td>
                      <div className="completion-container">
                        <span className="completion-text">{project.completion_percentage}%</span>
                        <div className="progress-bar-bg">
                          <div 
                            className="progress-bar-fill" 
                            style={{ 
                                width: `${project.completion_percentage}%`,
                                backgroundColor: project.completion_percentage === 100 ? '#38a169' : '#3182ce'
                            }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td><button className="menu-dot-btn"><i className="bi bi-three-dots-vertical"></i></button></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* PROJECTS TABLE (Section Baru di Bawahnya) */}
      <div className="table-card mt-24">
        <div className="table-header">
          <h3>Projects</h3>
          <p className="sub-header-text">
            <i className="bi bi-check-circle-fill text-success"></i> <strong>30 done</strong> this month
          </p>
        </div>
        <div className="table-responsive">
          <table className="purity-table">
            <thead>
              <tr>
                <th>COMPANIES</th>
                <th>BUDGET</th>
                <th>STATUS</th>
                <th>COMPLETION</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {projectsData.map((project, idx) => (
                <tr key={idx}>
                  <td>
                    <div className="project-info">
                      <i className={`bi ${project.logo}`} style={{ color: project.color }}></i>
                      <span className="bold-text">{project.name}</span>
                    </div>
                  </td>
                  <td className="bold-text">{project.budget}</td>
                  <td className="bold-text">{project.status}</td>
                  <td>
                    <div className="completion-container">
                      <span className="completion-text">{project.completion}%</span>
                      <div className="progress-bar-bg">
                        <div 
                          className="progress-bar-fill" 
                          style={{ width: `${project.completion}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td><button className="menu-dot-btn"><i className="bi bi-three-dots-vertical"></i></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}