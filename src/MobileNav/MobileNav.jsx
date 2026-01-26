import React, { useState, useContext } from "react";
import "./MobileNav.css";
import logo from "../assets/logo.svg";
import ieee from "../assets/ieee.svg";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";

export default function MobileNavbar() {
  const { isLoggedin, setIsLoggedin } = useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false);
  const [imgsrc, setImgsrc] = useState(
    "https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg"
  );

  function handleLogout() {
    setIsLoggedin(false);
    localStorage.removeItem("isLoggedin");
    window.location.reload();
  }

  function toggleMenu() {
    setIsOpen(!isOpen);
  }

  return (
    <>
      <nav className="mobile-navbar">
        <div className="mobile-header">
          <Link to="/" className="mobile-brand">
            <img src={ieee} alt="Logo" className="mobile-logo-img" />
            {/* <span className="mobile-brand-text">CRYPT</span> */}
          </Link>

          <div className={`hamburger-menu ${isOpen ? 'open' : ''}`} onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <div className="drawer-content">
          <div className="drawer-links">
            <a href="/#about" className="drawer-item" onClick={() => setIsOpen(false)}>About</a>
            <Link to="/faq" className="drawer-item" onClick={() => setIsOpen(false)}>FAQ</Link>
            <Link to="/rules" className="drawer-item" onClick={() => setIsOpen(false)}>Rules</Link>
            <a href="/#contact" className="drawer-item" onClick={() => setIsOpen(false)}>Contact</a>
          </div>

          <div className="drawer-footer">
            {isLoggedin ? (
              <>
                <div className="user-profile-summary">
                  <img src={imgsrc} alt="Profile" className="drawer-profile-img" />
                  <span className="user-status">Logged In</span>
                </div>
                <Link to="/quiz" onClick={() => setIsOpen(false)} className="full-width-link">
                  <button className="drawer-action-btn primary">Competition</button>
                </Link>
                <button onClick={handleLogout} className="drawer-action-btn secondary">Logout</button>
              </>
            ) : (
              <>
                <Link to="/signin" onClick={() => setIsOpen(false)} className="full-width-link">
                  <button className="drawer-action-btn primary">Sign In</button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Overlay backdrop */}
      {isOpen && <div className="mobile-backdrop" onClick={() => setIsOpen(false)}></div>}
    </>
  );
}
