import React from "react";
import "./about.css";
import logo from "./logo.png"
export default function About() {
  return (
    <section className="about-section">
      <h1 className="about-heading">About Us</h1>

      <div className="about-cards">
        <div className="about-card">
          <p>
            D3CRYPT IS AN ANNUAL ONLINE CRYPTIC HUNT ORGANIZED BY THE IEEE
            STUDENT BRANCH MANIPAL. THE EVENT IS DESIGNED TO ENCOURAGE
            INTERACTION BETWEEN FIRST-YEAR STUDENTS AND SENIORS WHILE
            CREATING AN ENGAGING AND COLLABORATIVE EXPERIENCE.
          </p>
        </div>

        <div className="about-card center-card">
          <div className="ieee-logo">
            <img src={logo} alt="IEEE Logo" />
          </div>
        </div>

        <div className="about-card">
          <p>
            IT ALSO PROVIDES A PLATFORM FOR THE PARTICIPANTS TO TEST THEIR
            PROBLEM-SOLVING SKILLS THROUGH A SERIES OF CLEVER AND CHALLENGING
            PUZZLES. WITH EXCITING CLUES, INTENSE COMPETITION, AND CASH PRIZES
            FOR THE TOP THREE WINNERS, THE EVENT PROMISES BOTH FUN AND
            INTELLECTUAL THRILL FOR EVERYONE INVOLVED!
          </p>
        </div>
      </div>
    </section>
  );
}