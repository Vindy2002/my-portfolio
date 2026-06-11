// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import About from './Pages/About';
import Projects from './Pages/Projects';
import Contact from './Pages/Contact';
import './App.css';


function Footer() {
  return (
    <footer style={{ backgroundColor: '#020617', color: '#475569', textAlign: 'center', padding: '20px', fontSize: '13px', borderTop: '1px solid #0f172a' }}>
      <p>© {new Date().getFullYear()} Vindya. All Rights Reserved. Built with React.js</p>
    </footer>
  );
}

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}