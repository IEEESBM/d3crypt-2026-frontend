import React from "react";
import "./quizEndCard.css";

const QuizEndCard = ({ score }) => {
  return (
    <div className="start-container">
      <div className="quiz-end-card">
        <h2>Quiz Completed!</h2>
        <p className="score">Your total score is: {score}</p>
        <p className="info">
          Results will be announced on{" "}
          <a href="https://www.instagram.com/ieeesbm/">
            IEEESBM's Instagram Page
          </a>
        </p>
      </div>
    </div>
  );
};

export default QuizEndCard;
