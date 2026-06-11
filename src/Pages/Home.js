// src/Pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';


export default function Home() {
  return (
    <main className="home-container">
      <div className="home-content">
        <p className="welcome-tag">WELCOME TO MY PORTFOLIO</p>
        <h1>Hi, I'm <span className="highlight">Nayomi Vindya </span></h1>
        <p className="description">
          An aspiring Full-Stack Developer & UI/UX Designer studying at ITUM. I build accessible, user-friendly, and meaningful web applications. Ready for internship opportunities!
        </p>
        <div className="button-group">
          <Link to="/projects" className="btn btn-primary">View My Work</Link>
          <Link to="/contact" className="btn btn-secondary">Contact Me</Link>
        </div>
      </div>
      <div className="home-image-area">
        <div className="image-wrapper">
          <img 
            src="/my-image.jpg"
            alt="Vindya - Professional Portfolio Headshot" 
            className="profile-img"
          />
        </div>
      </div>
    </main>
  );
}