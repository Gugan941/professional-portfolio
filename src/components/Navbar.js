import React from "react";
import resume from "../resume.pdf";
import { FaDownload } from "react-icons/fa"; // ✅ import icon

const Navbar = ({ activePage, setActivePage }) => {

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = resume;
    link.download = "Gugan_Resume.pdf";
    link.click();
  };

  return (
    <div className="nav-wrapper">
      <div className="top-nav">

        <span
          className={activePage === "about" ? "active" : ""}
          onClick={() => setActivePage("about")}
        >
          About
        </span>

        <span
          className={activePage === "resume" ? "active" : ""}
          onClick={() => setActivePage("resume")}
        >
          Resume
        </span>

        <span
          className={activePage === "projects" ? "active" : ""}
          onClick={() => setActivePage("projects")}
        >
          Projects
        </span>

        <span
          className={activePage === "contact" ? "active" : ""}
          onClick={() => setActivePage("contact")}
        >
          Contact
        </span>

        {/* ✅ DOWNLOAD BUTTON WITH ICON */}
        <span className="download-btn" onClick={handleDownload}>
          <FaDownload className="download-icon" /> Download CV
        </span>

      </div>
    </div>
  );
};

export default Navbar;