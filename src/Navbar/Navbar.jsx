import { React, useEffect, useState, useContext } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { AiOutlineArrowRight } from "react-icons/ai";
import logo from "../assets/logo.svg";
import { AppContext } from "../context/AppContext";

export default function NavBar() {
  const { isLoggedin, setIsLoggedin, getUserData } = useContext(AppContext);
  const [imgsrc, setImgsrc] = useState(
    "https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg"
  );
  const [visible, setVisible] = useState(false);

  // Add click outside listener
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if the click was outside both the profile image and dropdown
      const profileImg = document.querySelector(".nav-profile");
      const dropdownDiv = document.querySelector(".dropdown-menu");

      if (profileImg && dropdownDiv) {
        if (
          !profileImg.contains(event.target) &&
          !dropdownDiv.contains(event.target)
        ) {
          setVisible(false);
        }
      }
    };

    // Add the event listener
    document.addEventListener("click", handleClickOutside);

    // Cleanup
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  // Check login state when component mounts
  useEffect(() => {
    const storedLoginState = localStorage.getItem("isLoggedin");
    if (storedLoginState === "true") {
      setIsLoggedin(true);
    }
  }, []);

  function handleLogout() {
    setIsLoggedin(false);
    localStorage.removeItem("isLoggedin");
    window.location.reload();
  }

  // Update localStorage whenever isLoggedin changes
  useEffect(() => {
    localStorage.setItem("isLoggedin", isLoggedin);
  }, [isLoggedin]);

  const toggleDropdown = (event) => {
    event.stopPropagation(); // Prevent click from immediately triggering document click handler
    setVisible(!visible);
  };

  return (
    <>
      <nav className="navbar-container">
        <div className="navbar-logo-wrapper">
          <Link to={"/"} className="logo-link">
            <img src={logo} className="logo-image" alt="Decrypt Logo" />
            <span className="logo-text">Crypt</span>
          </Link>
        </div>

        <div className="navbar-links">
          <div className="nav-link-item">
            <a href="/#about">About</a>
          </div>
          <div className="nav-link-item">
            <Link to={"/faq"}>FAQ</Link>
          </div>
          <div className="nav-link-item">
            <Link to={"/rules"}>Rules</Link>
          </div>
          <div className="nav-link-item">
            <a href="/#contact">Contact</a>
          </div>
        </div>

        <div className="navbar-actions">
          {isLoggedin ? (
            <div className="logged-in-actions">
              <Link to={"/quiz"} className="action-link">
                <button className="competition-btn">
                  <span>Head to Competition</span>
                  <div className="btn-glow"></div>
                </button>
              </Link>
              <div className="profile-container">
                <img
                  onClick={toggleDropdown}
                  className="nav-profile"
                  src={imgsrc}
                  alt="Profile"
                />
                {visible && (
                  <div
                    className="dropdown-menu"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button className="dropdown-item" onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <Link to={"/signin"}>
              <button className="signin-btn">
                <span>Sign in</span>
                <AiOutlineArrowRight className="btn-icon" />
              </button>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}


