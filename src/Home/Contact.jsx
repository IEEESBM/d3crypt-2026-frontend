import React from "react";
import "./Contact.css";
import insta from "../assets/instagram.svg";
import net from "../assets/net.svg";
import logo from "../assets/ieee_logo.svg";
import youtube from "../assets/youtube.svg";
import { SiLinkedin, SiMinutemailer } from "react-icons/si";

export default function Contact() {
  return (
    <footer className="footer-section" id="contact">
      <div className="footer-container">
        <h2 className="footer-heading">Contact</h2>

        <div className="social-links-container">
          <a href="https://ieeemanipal.com/" target="_blank" rel="noopener noreferrer" className="social-card">
            <img src={net} alt="Website" className="social-icon" />
            <span className="social-text">ieeemanipal.com</span>
          </a>

          <a href="https://www.instagram.com/ieeesbm/?hl=en" target="_blank" rel="noopener noreferrer" className="social-card">
            <img src={insta} alt="Instagram" className="social-icon" />
            <span className="social-text">ieeesbm</span>
          </a>

          <a href="https://www.youtube.com/channel/UCeK19_N4m-37SiiUxSx1jzg" target="_blank" rel="noopener noreferrer" className="social-card">
            <img src={youtube} alt="YouTube" className="social-icon" />
            <span className="social-text">IEEE SBM</span>
          </a>
        </div>

        <div className="footer-bottom">
          <img src={logo} alt="IEEE Logo" className="footer-logo" />
          <p className="footer-text">D3CRYPT, IEEESBM’s annual cryptic hunt is here!</p>

          <div className="footer-icons">
            <a href="https://www.linkedin.com/company/ieee-student-branch-manipal/" target="_blank" rel="noopener noreferrer" className="icon-link">
              <SiLinkedin />
            </a>
            <a href="mailto:info@ieeesbm.com" target="_blank" rel="noopener noreferrer" className="icon-link">
              <SiMinutemailer />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
