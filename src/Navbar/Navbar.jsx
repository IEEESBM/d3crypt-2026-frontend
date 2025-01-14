import { React, useEffect, useState, useContext } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { AiOutlineArrowRight } from "react-icons/ai";
import logo from "../assets/logo.svg";
import axios from "axios";
import { AppContent } from "../context/AppContext";

export default function NavBar() {
  const { isLoggedin, setIsLoggedin, getUserData } = useContext(AppContent);
  const [imgsrc, setImgsrc] = useState(
    "https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg"
  );
  const [visible, setVisible] = useState(false);

  // Add click outside listener
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if the click was outside both the profile image and dropdown
      const profileImg = document.querySelector('.nav-profile');
      const dropdownDiv = document.querySelector('.hover-div');
      
      if (profileImg && dropdownDiv) {
        if (!profileImg.contains(event.target) && !dropdownDiv.contains(event.target)) {
          setVisible(false);
        }
      }
    };

    // Add the event listener
    document.addEventListener('click', handleClickOutside);

    // Cleanup
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  // Check login state when component mounts
  useEffect(() => {
    const storedLoginState = localStorage.getItem('isLoggedin');
    if (storedLoginState === 'true') {
      setIsLoggedin(true);
    }
  }, []);

  function handleLogout() {
    setIsLoggedin(false);
    localStorage.removeItem('isLoggedin');
    window.location.reload();
  }

  // Update localStorage whenever isLoggedin changes
  useEffect(() => {
    localStorage.setItem('isLoggedin', isLoggedin);
  }, [isLoggedin]);

  const toggleDropdown = (event) => {
    event.stopPropagation(); // Prevent click from immediately triggering document click handler
    setVisible(!visible);
  };

  return (
    <>
      <div className="nav-container">
        <div className="nav-logo">
          <Link to={"/"}>
            <img src={logo} className="logo-1" />
            <span className="nav-crypt-2">Crypt</span>
          </Link>
        </div>
        <div className="main-nav">
          <div className="nav-item">
            <a href="/#about" id="nav-link">
              About
            </a>
          </div>
          <div className="nav-item">
            <Link to={"/faq"} id="nav-link">
              FAQ
            </Link>
          </div>{" "}
          <div className="nav-item">
            <Link to={"/rules"} id="nav-link">
              Rules
            </Link>
          </div>
          <div className="nav-item">
            <a id="nav-link" href="/#contact">
              Contact
            </a>
          </div>
        </div>
        {isLoggedin ? (
          <>
            <div className="isLoggedin">
              <Link to={"/quiz"}>
                <button className="comp-btn">
                  <span className="comp">Head over to the competition</span>
                  <div className="overlay"></div>
                </button>
              </Link>
              <img
                onClick={toggleDropdown}
                className="nav-profile"
                src={imgsrc}
              />
            </div>
          </>
        ) : (
          <>
            <Link to={"/signin"}>
              <button className="login-btn">
                <span className="login">Sign in</span>
                <AiOutlineArrowRight className="right-arrow" />
              </button>
            </Link>
          </>
        )}
      </div>
      {visible && (
        <div
          className="hover-div"
          onClick={(e) => e.stopPropagation()} // Prevent clicks inside dropdown from closing it
        >
          <a className="hover-item" href={"/user-profile"}>
            Profile
          </a>
          <a className="hover-item" onClick={handleLogout}>
            Logout
          </a>
        </div>
      )}
    </>
  );
}