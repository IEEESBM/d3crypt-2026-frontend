import React from "react";
import FAQs from "../assets/FAQs.svg";
import ieee from "../assets/ieee.svg";
import rules from "../assets/rules.svg";
import "./Mobileh2.css";
import { AiOutlineArrowRight } from "react-icons/ai";

export default function Mobileh2() {
  return (
    <>
      <div className="hcontainer2_1">
        <img src={ieee} className="ieee-img" />
        <div className="about-head">About Us</div>
        <br /> <br />
        <div className="about-text">
          Welcome to D3CRYPT. An annual online cryptic hunt conducted by IEEE
          Student Branch Manipal for increasing interaction among the first-year
          students and the senior students, D3CRYPT also provides a platform for
          students of the second year and above to test their prowess as the
          next Sherlock Holmes. The event has added perks, including cash prizes
          for the first three position holders.
        </div>
        <div className="faq-head">FAQs</div>
        <img src={FAQs} className="faq-img" />
        <span className="ellipse1"></span>
        <div className="faq-list1">
          <span className="bold">
            What is the D3CRYPT? When is it conducted?
          </span>
          <br />
          D3CRYPT is an online guessing game made to test your analytical
          aptitude. The event will be live from 6th April 6 P.M. - 8th April 6
          P.M.
        </div>
        <span className="ellipse2"></span>
        <div className="faq-list2">
          <span className="bold">Who can participate?</span>
          <br />
          The event is open to all Undergraduate branches and colleges
        </div>
        <span className="ellipse3"></span>
        <div className="faq-list3">
          <span className="bold">Wondering about the prizes?</span>
          <br />
          The top three position holders will score cash awards
        </div>
        <a href="/faq">
          <button className="faq-btn">
            <span className="faq-btn-text">
              Read More <AiOutlineArrowRight className="arrow-right" />
            </span>
          </button>
        </a>
        <img src={rules} className="rules-img" />
        <div className="rules-head">Rules</div>
        <span className="ellipse4"></span>
        <div className="rules-list1">
          <span className="bold">
            Get, Set, D3CRYPT!
            <br />
          </span>
        </div>
        <span className="ellipse5"></span>
        <div className="rules-list2">
          <span className="bold">
            <br />
          </span>
          1. The contest tests your resolution to hunt down clues and ascertain
          the best solution. Channel your inner Sherlock Holmes and place your
          best guess by connecting the dots between the visual aids provided.
        </div>
        <br /> <br /> <br />
        <span className="ellipse6"></span>
        <div className="rules-list3">
          <span className="bold"></span>
          <br /> <br />
          2. Starting on 6th April 6 P.M., your quest ends in 48 hours. You need
          to finish answering all the questions within the allotted time. <br />
        </div>
        <span className="ellipse7"></span>
        <div className="rules-list4">
          <span className="bold">
            <br />
          </span>
          <br />
          3. In case of a scoring dispute, the admin’s decision is final and
          absolute.
        </div>
        <a href="/rules">
          <button className="rules-btn">
            <span className="rules-btn-text">
              Read More
              <AiOutlineArrowRight className="arrow-right" />
            </span>
          </button>
        </a>
      </div>
    </>
  );
}
