import React, { useEffect } from "react";
import {
  FaUser,
  FaEnvelope,
  FaCommentDots,
  FaPhoneAlt,
  FaMapMarkerAlt
} from "react-icons/fa";

const Contact = () => {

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

  // ✅ HANDLE FORM SUBMIT (NO BACKEND)
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form[0].value;
    const email = form[1].value;
    const message = form[2].value;

    // ✅ MAILTO LINK
    const mailtoLink = `mailto:gugans941@gmail.com?subject=Portfolio Contact from ${name}&body=Name: ${name}%0AEmail: ${email}%0A%0A${message}`;

    window.location.href = mailtoLink;

    // ✅ SUCCESS MESSAGE
    alert("Message ready to send via your email!");

    form.reset();
  };

  return (
    <div className="resume-container">

      <h1 className="title">Contact</h1>
      <div className="underline"></div>

      <div className="contact-layout fade-in-section">

        {/* LEFT SIDE - INFO */}
        <div className="contact-info">

          <div className="info-card">
            <FaEnvelope />
            <div>
              <h4>Email</h4>
              <p>gugans941@gmail.com</p>
            </div>
          </div>

          <div className="info-card">
            <FaPhoneAlt />
            <div>
              <h4>Phone</h4>
              <p>+91 9360222232</p>
            </div>
          </div>

          <div className="info-card">
            <FaMapMarkerAlt />
            <div>
              <h4>Location</h4>
              <p>Chennai, India</p>
            </div>
          </div>

          {/* ✅ EXTRA SMALL TEXT */}
          <p className="contact-note">
            Feel free to reach out for collaborations, projects, or just a friendly chat 👋
          </p>

        </div>

        {/* RIGHT SIDE - FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>

          <div className="input-group">
            <FaUser className="input-icon" />
            <input type="text" placeholder="Your Name" required />
          </div>

          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input type="email" placeholder="Your Email" required />
          </div>

          <div className="input-group textarea">
            <FaCommentDots className="input-icon" />
            <textarea placeholder="Your Message..." rows="16" required />
          </div>

          <button type="submit" className="contact-btn mt-2">
            Send Message
          </button>

        </form>

      </div>
    </div>
  );
};

export default Contact;