// src/Pages/Projects.js
import React from 'react';
import './Projects.css';

export default function Projects() {
  
  const myProjects = [
    {
      title: "Digital Attendance System using Face Recognition",
      description: "An automated attendance management system that uses facial recognition technology to detect, verify, and log user attendance in real-time, eliminating manual errors and proxy attendance.",
      tech: ["HTML", "CSS", "PHP", "JavaScript"],
      github: "https://github.com/Nuwanthi608/Digital-Attending-System-Using-Face-Recognition.git",
    },
    {
      title: "User Management Module - Supply Chain System",
      description: "A secure and robust subsystem developed for a Supply Chain Management platform. Features Role-Based Access Control (RBAC), user authentication, and secure session logs.",
      tech: ["React.js", "Spring Boot", "Postman", "Docker"],
      github: "https://github.com/Vindy2002/user-management.git",
      
    },
  
    {
      title: "AI-Based Surplus Food Distribution System",
      description: "A group project platform developed for supermarkets to upload near-expiry food details, helping NGOs seamlessly collect food and reduce waste.",
      tech: ["React.js", "Python", "MongoDB"],
      github: "https://github.com/anjanashasimal/Zero-Waste.git",
    },
    
  ];

  return (
    <main className="projects-container">
      <section className="projects-header">
        <h2>My Projects</h2>
        <p className="subtitle">A showcase of systems built during my academic journey.</p>
        <div className="underline"></div>
      </section>

      <div className="projects-grid">
        {myProjects.map((project, index) => (
          <article key={index} className="project-card">
            <div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="tech-badge">{t}</span>
                ))}
              </div>
            </div>
            <div className="project-actions">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="github-link">
                View Source Code →
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}