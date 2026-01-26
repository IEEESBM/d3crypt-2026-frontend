import React from "react";
import FAQs from "../assets/FAQs.svg";
import ieee from "../assets/ieee.svg";
import rules from "../assets/rules.svg";
import { AiOutlineArrowRight } from "react-icons/ai";
import "./InfoSections.css"; // New dedicated CSS

export default function H2() {
  return (
    <div className="info-sections-container">

      {/* About Section */}
      <section className="info-section" id="about">
        <div className="section-grid">
          <div className="section-visual">
            <img src={ieee} alt="IEEE SBM" className="section-img" />
          </div>
          <div className="section-content">
            <h2 className="section-title">About Us</h2>
            <div className="text-card">
              <p>
                Welcome to D3CRYPT, an annual online cryptic hunt conducted by IEEE Student Branch Manipal.
                It serves as a platform to increase interaction between first-year and senior students.
              </p>
              <br />
              <p>
                D3CRYPT challenges students of 2nd year and above to test their prowess as the next Sherlock Holmes.
                The event features exciting perks, including cash prizes for the top three finishers!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="info-section">
        <div className="section-grid reverse">
          <div className="section-visual">
            <img src={FAQs} alt="FAQs" className="section-img" />
          </div>
          <div className="section-content">
            <h2 className="section-title">FAQs</h2>
            <div className="faq-list">
              <div className="faq-item">
                <span className="item-title">What is D3CRYPT? When is it?</span>
                <span className="item-desc">
                  An online guessing game to test analytical aptitude. Live from April 6th, 6 PM to April 8th, 6 PM.
                </span>
              </div>
              <div className="faq-item">
                <span className="item-title">Who can participate?</span>
                <span className="item-desc">
                  Open to all Undergraduate branches and colleges.
                </span>
              </div>
              <div className="faq-item">
                <span className="item-title">Prizes?</span>
                <span className="item-desc">
                  Cash awards for the top three position holders!
                </span>
              </div>
            </div>

            <div className="section-action">
              <a href="/faq" className="action-btn">
                <span>Read More</span>
                <AiOutlineArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Rules Section */}
      <section className="info-section">
        <div className="section-grid">
          <div className="section-visual">
            <img src={rules} alt="Rules" className="section-img" />
          </div>
          <div className="section-content">
            <h2 className="section-title">Rules</h2>
            <div className="rules-list">
              <div className="rules-item">
                <span className="item-desc">
                  The contest tests your resolution to hunt down clues. Connect the dots between visual aids to find the solution.
                </span>
              </div>
              <div className="rules-item">
                <span className="item-desc">
                  The quest begins on April 6th at 6 PM and ends in 48 hours. Answer all questions within the time limit.
                </span>
              </div>
              <div className="rules-item">
                <span className="item-title">Admin's Word is Final</span>
                <span className="item-desc">
                  In case of any scoring dispute, the admin’s decision is absolute.
                </span>
              </div>
            </div>

            <div className="section-action">
              <a href="/rules" className="action-btn">
                <span>Read More</span>
                <AiOutlineArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
