import React, { useEffect, useState } from "react";
import { AiOutlineArrowDown } from "react-icons/ai";
// import FlipDown from "../../../public/flipdown";
import disc from "../assets/disc.svg";
import logo from "../assets/logo.svg";

import "./Home.css";

export default function Home() {
  const [loggedin, setLoggedin] = useState(false);

  return (
    <div className="home-container">
      <main className="hero-section">
        <div className="content-wrapper">
          <div className="hero-text-content">
            <div className="heading-wrapper">
              <img src={'/images/headingZ.png'} alt="Decrypt Event Heading" className="heading-image" />
            </div>

            <div className="description-block">
              <p className="description-text">
                Welcome to D3crypt, the annual online Cryptic hunt hosted by the IEEE Student Branch Manipal.
              </p>
              <p className="description-text">
                D3crypt offers an exciting platform for 2nd year students and above to sharpen their wits and prove themselves as the next Sherlock Holmes.
              </p>
              <p className="description-text highlight-text">
                With the thrill of cracking cryptic clues comes even more excitement - Cash prizes await the top 3 finishers!
              </p>
            </div>

            <div className="cta-group">
              <div className="coming-soon-label">Coming Soon</div>

              {/* Flipdown container*/}
              <div id="flipdown" className="flipdown"></div>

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

          <div className="hero-visuals">
            {/* Placeholder for visuals*/}
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <span className="scroll-text">Read More</span>
          <AiOutlineArrowDown className="scroll-arrow" />
        </a>
      </main>
    </div>
  );
}
