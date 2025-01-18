import "./quiz.css";
import { useState, useEffect, useContext } from "react";
import Popup from "./popup.jsx";
import axios from "axios";
import { AppContext } from "../context/AppContext.jsx";
import QuizEndCard from "./quizEndCard.jsx";

function Quiz() {
  const [images, setImages] = useState([]);
  const [score, setScore] = useState(0);
  const [challengeNo, setChallengeNo] = useState(0);
  const [challengeDifficulty, setChallengeDifficulty] = useState("");
  const [questionId, setQuestionId] = useState("");
  const [answer, setAnswer] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [hints, setHints] = useState([]);
  const [error, setError] = useState("");
  const [questionScore, setQuestionScore] = useState(0);
  const [isLast, setIsLast] = useState(false);
  const [quizEnd, setQuizEnd] = useState(false);

  const { userData, getUserData } = useContext(AppContext);

  useEffect(() => {
    if (!userData) {
      getUserData();
    }
  }, []);

  const handleStart = async () => {
    const response = await axios.get("/question/start");
    const imagesArray = response.data.question.images;
    console.log(response.data);
    setImages(imagesArray);
    setChallengeNo(response.data.question.order);
    setChallengeDifficulty(response.data.question.Difficulty);
    setQuestionId(response.data.question._id);
    setScore(response.data.totalScore);
    setAttempts(response.data.scoreRecord[0]?.attempts);
    setIsLast(response.data.question.isLast);
  };

  const handleNext = async () => {
    try {
      const response = await axios.post(`/question/next/${challengeNo}`, {
        questionId: questionId,
        userAnswer: answer,
      });

      // Extract the data from the response
      const imagesArray = response.data.nextQuestion.images;
      const score = response.data.totalScore;
      const question = response.data.nextQuestion._id;
      const attempts =
        question === questionId ? response.data.scoreRecord.attempts : 0;

      // Update states
      setImages(imagesArray);
      setScore(score);
      setAttempts(attempts);
      setQuestionId(question);
      setChallengeNo(response.data.nextQuestion.order);
      setChallengeDifficulty(response.data.nextQuestion.Difficulty);
      setIsLast(response.data.nextQuestion.isLast);
      setAnswer("");

      console.log("Images:", imagesArray);
      console.log("Score:", score);
      console.log("Attempts:", attempts);
      console.log("questions:", question);
    } catch (error) {
      console.error("Error fetching images:", error);
    }
  };

  const handleSkip = async () => {
    try {
      const response = await axios.post(`/question/skip/${challengeNo}`, {
        questionId: questionId,
      });

      // Extract the data from the response
      const imagesArray = response.data.nextQuestion.images;
      const question = response.data.nextQuestion._id;
      const attempts =
        question === questionId ? response.data.scoreRecord.attempts : 0;

      // Update states
      setImages(imagesArray);
      setAttempts(attempts);
      setQuestionId(question);
      setChallengeNo(response.data.nextQuestion.order);
      setChallengeDifficulty(response.data.nextQuestion.Difficulty);
      setIsLast(response.data.nextQuestion.isLast);

      console.log("Images:", imagesArray);
      console.log("Score:", score);
      console.log("Attempts:", attempts);
      console.log("questions:", question);
    } catch (error) {
      console.error("Error fetching images:", error);
    }
  };

  const requestHint = async () => {
    if (hints.length < 2) {
      try {
        const response = await axios.post(`/question/request-hint`, {
          questionId: questionId,
        });

        if (response.data && response.data.hint) {
          const newHint = response.data.hint;
          setHints((prevHints) => [...prevHints, newHint]);
          setQuestionScore(response.data.totalScore);
        }
      } catch (error) {
        setError(error.response?.data?.error || "Failed to fetch the hint");
      }
    }
  };

  const handleSubmit = async () => {
    const response = await axios.post(`/question/submit/${challengeNo}`, {
      questionId: questionId,
      userAnswer: answer,
    });

    if (response.data.quizEnd) {
      setQuizEnd(true);
      const score = response.data.totalScore;
      setScore(score);
    } else {
      const imagesArray = response.data.nextQuestion.images;
      const score = response.data.totalScore;
      const question = response.data.nextQuestion._id;
      const attempts =
        question === questionId ? response.data.scoreRecord.attempts : 0;

      setImages(imagesArray);
      setScore(score);
      setAttempts(attempts);
      setQuestionId(question);
      setChallengeNo(response.data.nextQuestion.order);
      setChallengeDifficulty(response.data.nextQuestion.Difficulty);
      setIsLast(response.data.nextQuestion.isLast);
      setAnswer("");
    }
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  const handleAnswerChange = (event) => {
    setAnswer(event.target.value);
  };

  return (
    <>
      {userData.quizEnd || quizEnd ? (
        <QuizEndCard score={userData.totalScore || score} />
      ) : images?.length > 0 ? (
        <div className="quiz-container">
          <header className="score-header">
            <h1 className="challenge-name">
              Challenge : {challengeNo} ({challengeDifficulty})
            </h1>
            <div className="score-attempts-container">
              <h2 className="score">Total Score: {score.toFixed(2)}</h2>
              <h2 className="attempts">
                Attempts (this challenge): {attempts}
              </h2>
            </div>
          </header>
          <div className="content-container">
            <div className="images-container">
              {images.map((image, index) => (
                <img
                  key={index}
                  src={`/images/${image}.jpg`}
                  alt={`Quiz ${index}`}
                  className="quiz-image"
                />
              ))}
            </div>
            <div className="hints-container">
              <p className={`hint ${hints.length < 1 ? "blur" : ""}`}>
                {hints.length === 0 ? "Hint 1 here" : hints[0]}
              </p>
              <p className={`hint ${hints.length < 2 ? "blur" : ""}`}>
                {hints.length < 2 ? "Hint 2 here" : hints[1]}
              </p>
              <button
                onClick={requestHint}
                className="unlock-button"
                disabled={hints.length === 2}
              >
                {hints.length === 0
                  ? "Request Hint (-30 points)"
                  : "Request Hint (-50 points)"}
              </button>
            </div>
          </div>
          <div className="bottom-container">
            <button onClick={handleSkip} className="skip-button">
              Skip
            </button>
            <div className="answer-container">
              <input
                type="text"
                value={answer}
                onChange={handleAnswerChange}
                placeholder="Write your answer"
                className="answer-input"
              />
              {isLast ? (
                <button onClick={handleSubmit} className="submit-button">
                  Submit
                </button>
              ) : (
                <button onClick={handleNext} className="submit-button">
                  Next
                </button>
              )}
            </div>
          </div>
          {showPopup && (
            <Popup
              attempts={attempts}
              closePopup={closePopup}
              questionScore={questionScore.toFixed(2)}
              hintRequests={hintRequests}
              score={score}
            />
          )}
        </div>
      ) : (
        <div className="start-container">
          <button onClick={handleStart} className="submit-button">
            {userData.lastQuestionOrder === 0
              ? "Start the Quiz 🚀"
              : "Resume the Quiz 🚀"}
          </button>
          <p>Welcome to the Decrypt Quiz! Here are the instructions:</p>
          <ul>
            <li>
              The answers will be checked against all possible valid logical
              combinations of uppercase and lowercase letters in the movie name.
            </li>
            <li>
              Examples of valid answers:
              <ul>
                <li>
                "Ocean Breeze", "OCEAN BREEZE", "ocean breeze", "Ocean
                  breeze".</li>
                <li>"Golden Hour", "GOLDEN HOUR", "golden hour".</li>
                <li>"7 Wonders", "7 wonders", "7 WONDERS" ,"SEVEN WONDERS" , "seven wonders" ,"Seven Wonders".</li>
              </ul>
            </li>
            <li>
              Scoring system:
              <ul>
                <li>
                  Points are awarded based on question difficulty:
                  <ul>
                    <li>Easy: 100 points</li>
                    <li>Medium: 200 points</li>
                    <li>Hard: 300 points</li>
                  </ul>
                </li>
                <li>
                  Points are adjusted based on the number of attempts:
                  <ul>
                    <li>1st attempt: Full points</li>
                    <li>2nd attempt: 90% of points</li>
                    <li>3rd attempt: 80% of points</li>
                    <li>4th and subsequent attempts: 50% of points</li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>
              Hints mechanism:
              <ul>
                <li>
                  Hints are available at a cost:
                  <ul>
                    <li>1st hint: -30 points</li>
                    <li>2nd hint: -50 points</li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>
              Bonus points:
              <ul>
                <li>
                  You earn a 20-point bonus for every 3 consecutive correct
                  answers!
                </li>
              </ul>
            </li>
          </ul>
          <p>Good luck and enjoy the quiz! 🚀</p>
        </div>
      )}
    </>
  );
}

export default Quiz;
