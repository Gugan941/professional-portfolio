import React, { useEffect } from "react";
import { FaBookOpen, FaCode, FaServer, FaTools, FaUserAlt, FaBriefcase } from "react-icons/fa";
import { GiSkills } from "react-icons/gi";
import { MdLanguage } from "react-icons/md";

const Resume = () => {

  // ✅ SCROLL ANIMATION
  useEffect(() => {
    const sections = document.querySelectorAll(".fade-in-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    sections.forEach((section) => observer.observe(section));
  }, []);

  return (
    <div className="resume-container">

      <h1 className="title">Resume</h1>
      <div className="underline"></div>

      {/* EDUCATION */}
      <div className="resume-section fade-in-section">
        <div className="section-header">
          <div className="section-icon">
            <FaBookOpen />
          </div>
          <h2>Education</h2>
        </div>

        <div className="timeline">

          <div className="timeline-item">
            <span className="dot"></span>
            <div>
              <h3>Full Stack Java Development</h3>
              <span className="year">2025 — 2026</span>
              <p>Itvedant Education Pvt. Ltd., Chennai (77% - First Class)</p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="dot"></span>
            <div>
              <h3>B.Sc Degree</h3>
              <span className="year">2024</span>
              <p>Madras University (75% - First Class)</p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="dot"></span>
            <div>
              <h3>Higher Secondary (XII)</h3>
              <span className="year">2021</span>
              <p>Sri Kulapathy Balaiah School (73%)</p>
            </div>
          </div>

        </div>
      </div>

      {/* EXPERIENCE */}
      <div className="resume-section fade-in-section">
        <div className="section-header">
          <div className="section-icon">
            <FaBriefcase />
          </div>
          <h2>Experience</h2>
        </div>

        <div className="timeline">

          <div className="timeline-item">
            <span className="dot"></span>
            <div>
              <h3>Frontend Developer Intern</h3>
              <span className="year">Dec 2023 — Mar 2026</span>
              <p>
                Developed responsive web applications using HTML, CSS, Bootstrap, 
                and React.js. Built dynamic UI components, improved performance, 
                and ensured cross-browser compatibility following modern frontend practices.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="dot"></span>
            <div>
              <h3>Executive (Warehouse Operations)</h3>
              <span className="year">Sep 2024 — Mar 2025</span>
              <p>
                Managed warehouse operations using SAP ERP including inventory control, 
                stock tracking, and logistics coordination. Ensured accurate data handling 
                and efficient workflow management.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* PROJECTS */}
      <div className="resume-section fade-in-section">
        <div className="section-header">
          <div className="section-icon">
            <FaCode />
          </div>
          <h2>Projects</h2>
        </div>

        <div className="timeline">

          <div className="timeline-item">
            <span className="dot"></span>
            <div>
              <h3>ERP Management System</h3>
              <span className="year">Full Stack Project</span>
              <p>
                Built a complete ERP system using React.js, Java, Spring Boot, and MySQL. 
                Implemented modules for customers, vendors, employees, and billing with 
                role-based access and REST API integration.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="dot"></span>
            <div>
              <h3>E-Commerce UI Clone</h3>
              <span className="year">Frontend Project</span>
              <p>
                Recreated a modern e-commerce UI using React.js and CSS with 
                responsive design and reusable components ensuring pixel-perfect layout.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="dot"></span>
            <div>
              <h3>Portfolio Website</h3>
              <span className="year">Personal Project</span>
              <p>
                Developed a responsive personal portfolio to showcase projects, 
                skills, and contact information with modern UI design.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* TECHNICAL SKILLS */}
      <div className="resume-section fade-in-section">
        <div className="section-header">
          <div className="section-icon">
            <GiSkills />
          </div>
          <h2>Technical Skills</h2>
        </div>

        <div className="timeline">

          <div className="timeline-item">
            <span className="dot"></span>
            <div>
              <h3><FaCode className="skill-title-icon" /> Frontend</h3>
              <div className="skill-tags">
                <span>HTML5</span>
                <span>CSS3</span>
                <span>JavaScript</span>
                <span>React.js</span>
                <span>Bootstrap</span>
              </div>
            </div>
          </div>

          <div className="timeline-item">
            <span className="dot"></span>
            <div>
              <h3><FaServer className="skill-title-icon" /> Backend</h3>
              <div className="skill-tags">
                <span>Java</span>
                <span>Spring Boot</span>
                <span>REST APIs</span>
              </div>
            </div>
          </div>

          <div className="timeline-item">
            <span className="dot"></span>
            <div>
              <h3><FaTools className="skill-title-icon" /> Tools</h3>
              <div className="skill-tags">
                <span>Git</span>
                <span>GitHub</span>
                <span>VS Code</span>
                <span>Postman</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* SOFT SKILLS */}
      <div className="resume-section fade-in-section">
        <div className="section-header">
          <div className="section-icon">
            <FaUserAlt />
          </div>
          <h2>Soft Skills</h2>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <span className="dot"></span>
            <div className="skill-tags">
              <span>Problem Solving</span>
              <span>Team Collaboration</span>
              <span>Communication</span>
              <span>Adaptability</span>
              <span>Time Management</span>
            </div>
          </div>
        </div>
      </div>

      {/* LANGUAGES */}
      <div className="resume-section fade-in-section">
        <div className="section-header">
          <div className="section-icon">
            <MdLanguage />
          </div>
          <h2>Languages</h2>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <span className="dot"></span>
            <div className="skill-tags">
              <span>English</span>
              <span>Tamil</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Resume;