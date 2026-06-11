// src/Pages/About.js
import React from 'react';
import './About.css';


function SkillTag(props) {
  return <span className="skill-tag">{props.skillName}</span>;
}

export default function About() {
  const technicalSkills = ['Java', 'Spring Boot', 'React.js', 'Figma (UI/UX)',  'SQL'];

  return (
    <main className="about-container">
      <section className="about-header">
        <h2>About Me</h2>
        <div className="underline"></div>
      </section>

      <div className="about-grid">
        <div className="about-info">
          <h3>My Education & Career Goals</h3>
          <p>
            I am currently reading for my Information Technology qualifications at the <strong>Institute of Technology, University of Moratuwa (ITUM)</strong>. 
          </p>
          <p>
            My immediate career goal is to secure a <strong>Full-Stack Developer Internship</strong> where I can apply my skills in backend frameworks like Spring Boot and frontend libraries like React.js.
          </p>
          <p>
            In the future, I aim to become a <strong>Senior Full-Stack Engineer and UI/UX Specialist</strong>, bridging the gap between complex software architecture and seamless, user-centric human-computer interfaces. I am highly motivated to learn next-generation technologies to solve real-world industry problems.
          </p>
          <div className="edu-card">
            <h4>Institute of Technology, University of Moratuwa</h4>
            <p className="sub-text">Field of Study: Information Technology</p>
          </div>
        </div>

        <div className="about-skills">
          <h3>Technical Skills</h3>
          <div className="skills-flex">
            {technicalSkills.map((skill, index) => (
              <SkillTag key={index} skillName={skill} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}