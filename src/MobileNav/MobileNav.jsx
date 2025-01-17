import React, { useState, useContext } from "react";
import "./MobileNav.css";
import logo from "../assets/logo.svg";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";

export default function MobileNavbar() {
  const { isLoggedin, setIsLoggedin } = useContext(AppContext);
  const [visible, setVisible] = useState(false);
  const [imgsrc, setImgsrc] = useState(
    "https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg"
  );

  function handleLogout() {
    setIsLoggedin(false);
    // Add any additional logout logic here
  }

  function toggleClass() {
    const div = document.getElementById("nav-icon2");
    div.classList.toggle("open");
    if (!div.classList.contains("open")) {
      div.style.position = "absolute";
    }
    document.querySelector(".slidenavbar").classList.toggle("slide");
    if (div.classList.contains("open")) {
      div.style.position = "fixed";
    }
  }

  return (
    <>
      <nav className="mobilenavbar">
        {isLoggedin ? (
          <img
            onMouseOver={() => setVisible(true)}
            className="nav-profile2"
            src={imgsrc}
            alt="Profile"
          />
        ) : (
          <div></div>
        )}
        <div id="nav-icon2" onClick={toggleClass}>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>
      <div className="slidenavbar">
        <div className="mobile-c">
          <Link to="/">
            <img src={logo} className="mobile-logo" alt="Logo" />
            <span className="mobile-span">CRYPT</span>
          </Link>
        </div>
        <div className="list-item i-1">
          <a className="list-link" href="/#about">
            About
          </a>
        </div>
        <div className="list-item">
          <Link className="list-link" to="/faq">
            FAQ
          </Link>
        </div>
        <div className="list-item">
          <Link className="list-link" to="/rules">
            Rules
          </Link>
        </div>
        <div className="list-item">
          <a className="list-link" href="/#contact">
            Contact
          </a>
        </div>
        {isLoggedin ? (
          <div className="btn-c">
            <Link to="/quiz">
              <button className="reg-button">
                Competition
                <div className="overlay"></div>
              </button>
            </Link>
          </div>
        ) : (
          <>
            <div className="btn-c">
              <button className="reg-button">
                Register
                <div className="overlay"></div>
              </button>
            </div>
            <div className="btn-c">
              <Link to="/signin">
                <button className="log-button">
                  Sign in
                  <div className="overlay"></div>
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
      {visible && (
        <div
          className="hover-div2"
          onMouseOver={() => setVisible(true)}
          onMouseLeave={() => setVisible(false)}
        >
          <Link className="hover-item2" to="/user-profile">
            Profile
          </Link>
          <button className="hover-item2" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </>
  );
}
