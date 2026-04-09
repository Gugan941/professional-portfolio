import React, { useEffect } from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import emma from "../emma.png";

const Projects = () => {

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

      <h1 className="title">Projects</h1>
      <div className="underline"></div>

      <div className="projects-list fade-in-section">

        {/* PROJECT */}
        <div className="project-row">
          
          <div className="project-image">
            <img src={emma} alt="project" />
          </div>

          <div className="project-content">
            <h3>Portfolio Website</h3>

            <p>
              A modern portfolio built with React featuring smooth animations,
              clean UI design, and fully responsive layout.
            </p>

            <div className="skill-tags">
              <span>React</span>
              <span>CSS</span>
              <span>Vercel</span>
            </div>

            <div className="project-buttons">
              <a href="https://website-clone-react-project.vercel.app/" target="_blank" rel="noreferrer">
                <FaExternalLinkAlt /> Live
              </a>
              <a href="https://github.com/yourrepo" target="_blank" rel="noreferrer">
                <FaGithub /> Code
              </a>
            </div>
          </div>

        </div>

        {/* PROJECT */}
        <div className="project-row">
          
          <div className="project-image">
            <img src={emma} alt="project" />
          </div>

          <div className="project-content">
            <h3>E-Commerce Website</h3>

            <p>
              Full-stack e-commerce application with authentication,
              cart system, and dynamic product management.
            </p>

            <div className="skill-tags">
              <span>React</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>

            <div className="project-buttons">
              <a href="#" target="_blank" rel="noreferrer">
                <FaExternalLinkAlt /> Live
              </a>
              <a href="#" target="_blank" rel="noreferrer">
                <FaGithub /> Code
              </a>
            </div>
          </div>

        </div>

        {/* PROJECT */}
        <div className="project-row">
          
          <div className="project-image">
            <img src={emma} alt="project" />
          </div>

          <div className="project-content">
            <h3>Chat Application</h3>

            <p>
              Real-time chat app with WebSocket integration,
              user authentication, and modern UI.
            </p>

            <div className="skill-tags">
              <span>React</span>
              <span>Socket.io</span>
              <span>Express</span>
            </div>

            <div className="project-buttons">
              <a href="#" target="_blank" rel="noreferrer">
                <FaExternalLinkAlt /> Live
              </a>
              <a href="#" target="_blank" rel="noreferrer">
                <FaGithub /> Code
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Projects;