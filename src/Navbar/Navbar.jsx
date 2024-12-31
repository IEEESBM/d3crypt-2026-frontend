import { React, useEffect, useState , useContext} from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { AiOutlineArrowRight } from "react-icons/ai";
import logo from "../assets/logo.svg";
import axios from "axios";
import { AppContent } from "../context/AppContext";

export default function NavBar() {
  // const { isLoggedIn } = useSelector((state) => state.signUp);
  const {isLoggedin, setIsLoggedin}  = useContext(AppContent);
  var [imgsrc, setImgsrc] = useState(
    "https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg"
  );
  function handleLogout() {
    //implement logout - clear cookies
    setIsLoggedin(false);
  }

  const [visible, setVisible] = useState(false);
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
                  {/* <div className="overlay"></div> */}
                </button>
              </Link>

              <img
                onMouseOver={() => {
                  setVisible(true);
                }}
                className="nav-profile"
                src={imgsrc}
              />
            </div>

            {/* <button className="login-btn" onClick={handleLogout}>
            <span className="login">Logout</span>
            <AiOutlineArrowRight className="right-arrow" />
          </button> */}
          </>
        ) : (
          <>
            {/* <Link to={"/register"}> */}
            <button className="register-btn">
              <span className="register">Register</span>
            </button>
            {/* </Link> */}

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
          onMouseOver={() => {
            setVisible(true);
          }}
          onMouseLeave={() => {
            setVisible(false);
          }}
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
