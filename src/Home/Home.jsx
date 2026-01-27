import React, { useState } from "react";
import { AiOutlineArrowDown } from "react-icons/ai";
import About from "../About/About";
import "./Home.css";

export default function Home() {
  const [loggedin] = useState(false);

  return (
    <div className="home-container">

      {/* FIGMA DIAGONAL BANDS */}
      <div className="figma-diagonals">
        <div className="diag diag-1"></div>
        <div className="diag diag-2"></div>
        <div className="diag diag-3"></div>
      </div>

      {/* CSS ROLLING DICE (NO IMAGES) */}
      <div className="dice dice-1"></div>
      <div className="dice dice-2"></div>

      <main className="hero-section">
        <div className="content-wrapper">
          <div className="hero-text-content">
            <div className="heading-wrapper">
              <img
                src="/images/headingZ.png"
                alt="Decrypt Event Heading"
                className="heading-image"
              />
            </div>

            <div className="cta-group">
              <div className="coming-soon-label">Coming Soon</div>

              {!loggedin && (
                <a href="/register" className="cta-link">
                  <button className="primary-cta-btn">
                    <span>Begin your Quest!</span>
                    <div className="btn-glow"></div>
                  </button>
                </a>
              )}
            </div>
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <span className="scroll-text">Read More</span>
          <AiOutlineArrowDown className="scroll-arrow" />
        </a>
      </main>

      <div id="about">
        <About />
      </div>
    </div>
  );
}
