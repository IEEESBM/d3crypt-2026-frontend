import React, { useState } from "react";
import Ques from "../assets/question.svg";
import "./signin.css";
import NavBar from "../Navbar/Navbar";
import { Link } from "react-router-dom";

export default function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <>
    <div className="bod">
      <div className="wrapper">
        <h1>Login</h1>
        <div className="input-box">
          <input type="text" placeholder = "Email" required />
        </div>
        <div className="input-box">
          <input type="password" placeholder = "Password" required />
        </div>
        <button type = "submit"> Sign In </button>

        <div className="register-link">
          <p> Haven't Registered Yet ?<a href="#">Register</a></p>
        </div>
      </div>
      <div className="right-side">
        <div className="que-img">
          <img className="girl-working" src = {Ques}/>
        </div>
        <div><p className="img-text"> You're Almost There !</p></div>
      </div>
    </div>
    </>
  );
}