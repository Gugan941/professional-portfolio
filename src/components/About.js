import React, { useEffect } from "react";
import { FaCode, FaServer, FaMobileAlt, FaLaptopCode } from "react-icons/fa";

const About = () => {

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
    <div className="about-container">

      {/* TITLE */}
      <div className="fade-in-section">
        <h1 className="title">About Me</h1>
        <div className="underline"></div>
      </div>

      {/* DESCRIPTION */}
      <div className="fade-in-section">
        <p className="desc">
          I'm a passionate Java Full Stack Developer based in Chennai, India, 
          with hands-on experience building scalable and responsive web applications 
          using React.js, Java, Spring Boot, and MySQL. I specialize in developing 
          end-to-end solutions by seamlessly integrating frontend and backend systems.
        </p>

        <p className="desc">
          I enjoy solving real-world problems through clean, efficient code and 
          modern development practices. With experience in RESTful API development, 
          UI design, and performance optimization, I focus on creating user-friendly, 
          high-performance applications that deliver real value.
        </p>
      </div>

      {/* SERVICES */}
      <div className="fade-in-section">
        <h2 className="section-title">What I'm Doing</h2>

        <div className="services">

          <div className="service-card">
            <FaCode className="icon" />
            <div>
              <h3>Frontend Development</h3>
              <p>
                Building responsive and dynamic user interfaces using React.js, 
                HTML, CSS, and modern UI practices.
              </p>
            </div>
          </div>

          <div className="service-card">
            <FaServer className="icon" />
            <div>
              <h3>Backend Development</h3>
              <p>
                Developing scalable backend systems using Java and Spring Boot 
                with secure and efficient RESTful APIs.
              </p>
            </div>
          </div>

          <div className="service-card">
            <FaLaptopCode className="icon" />
            <div>
              <h3>Full Stack Projects</h3>
              <p>
                Creating complete web applications including ERP systems 
                with database integration and role-based access control.
              </p>
            </div>
          </div>

          <div className="service-card">
            <FaMobileAlt className="icon" />
            <div>
              <h3>Responsive Design</h3>
              <p>
                Ensuring cross-device compatibility with mobile-first 
                and performance-optimized design.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="fade-in-section">
        <h2 className="section-title">Highlights</h2>

        <div className="testimonials">

          <div className="testimonial-card">
            <div>
              <h3>ERP System Project</h3>
              <p>
                Built a full-stack ERP system with modules for customers, 
                vendors, employees, and billing using React, Spring Boot, and MySQL.
              </p>
            </div>
          </div>

          <div className="testimonial-card">
            <div>
              <h3>Frontend Internship</h3>
              <p>
                Developed responsive UI components and improved performance 
                at Codeship using React.js and Bootstrap.
              </p>
            </div>
          </div>

          <div className="testimonial-card">
            <div>
              <h3>UI Clone Project</h3>
              <p>
                Recreated a modern e-commerce UI with pixel-perfect accuracy 
                and reusable React components.
              </p>
            </div>
          </div>

          <div className="testimonial-card">
            <div>
              <h3>Portfolio Website</h3>
              <p>
                Designed and developed a personal portfolio showcasing projects, 
                skills, and responsive UI design.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default About;