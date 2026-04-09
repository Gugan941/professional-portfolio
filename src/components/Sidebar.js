import React from "react";
import image from "../image.png";

import { FaEnvelope, FaPhoneAlt, FaCalendarAlt, FaMapMarkerAlt, FaFacebookF,  FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

const Sidebar = () => {
    return (
        <div className="sidebar-wrapper d-flex justify-content-center ">
            <div className="sidebar-card">

                {/* Avatar */}
                <div className="avatar-box">
                    <img src={image} alt="avatar" className="img-fluid"/>
                </div>

                {/* Name */}
                <h2 className="name">Gugan S</h2>

                {/* Title */}
                <div className="role">Java Full Stack Developer</div>

                <hr className="divider" />

                {/* Info */}
                <div className="info-item">
                    <div className="icon-box"><FaEnvelope /></div>
                    <div>
                        <p className="label">EMAIL</p>
                        <p className="value">gugans941@gmail.com</p>
                    </div>
                </div>

                <div className="info-item">
                    <div className="icon-box"><FaPhoneAlt /></div>
                    <div>
                        <p className="label">PHONE</p>
                        <p className="value">+91 9360222232</p>
                    </div>
                </div>

                <div className="info-item">
                    <div className="icon-box"><FaCalendarAlt /></div>
                    <div>
                        <p className="label">BIRTHDAY</p>
                        <p className="value">Sep 25, 2004</p>
                    </div>
                </div>

                <div className="info-item">
                    <div className="icon-box"><FaMapMarkerAlt /></div>
                    <div>
                        <p className="label">LOCATION</p>
                        <p className="value">Chennai, India</p>
                    </div>
                </div>

                {/* Social Icons */}
                <div className="socials pt-5">
                   {/*  <a href="https://www.facebook.com/s.gugan.2025" target="_blank" rel="noopener noreferrer"> */}
                        <FaFacebookF />
                  {/*   </a> */}
                   {/*  <a href="https://www.linkedin.com/in/gugan-s-22658138a/" target="_blank" rel="noopener noreferrer"> */}
                        <FaLinkedin />
                 {/*    </a> */}
                   {/*  <a href="https://www.instagram.com/jfx_tragickid" target="_blank" rel="noopener noreferrer"> */}
                        <FaInstagram />
                   {/*  </a> */}
                   {/*  <a href="https://github.com/Gugan941" target="_blank" rel="noopener noreferrer"> */}
                        <FaGithub />
                  {/*   </a> */}
                </div>

            </div>
        </div>
    );
};

export default Sidebar;