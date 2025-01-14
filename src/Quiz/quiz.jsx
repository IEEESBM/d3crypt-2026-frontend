import "./quiz.css";
import { useState, useEffect } from "react";
import Answer from "./answer.jsx";
import Popup from "./popup.jsx";
import axios from "axios";

function Quiz() {
  const [submitCount, setSubmitCount] = useState(0);
  const [images, setImages] = useState([]);
  const [score, setScore] = useState(100);
  const [challengeName] = useState("Sample Challenge");
  const [answer, setAnswer] = useState("1");
  const [attempts, setAttempts] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [hintRequests, setHintRequests] = useState(0);
  const [hints, setHints] = useState(["", ""]); // State to store hints
  const [error, setError] = useState("");
  const correctAnswer = "correct"; // Dummy correct answer
  const initialQuestionScore = 100; // Initial score for each question
  const [questionScore, setQuestionScore] = useState(initialQuestionScore);
  const [userId] = useState("678000b3ee6a2b60aba06274"); // Dummy userId
  const [questionId,setQuestionId] = useState("67816e277f1ad0756d8f5488"); // Dummy questionId
  const url = "http://localhost:4000/api/question";
  const displayedImages = Array.isArray(images)
    ? images.slice(submitCount * 4, (submitCount + 1) * 4)
    : [];
  const handleNext = async () => {
    try {
      const response = await axios.post(url + "/next", {
        userId: userId,
        questionId: questionId,
        userAnswer: answer,
      });

      // Extract the data from the response
      const imagesArray = response.data.nextQuestion.images;
      const score = response.data.scoreRecord.pointsAwarded;
      const attempts = response.data.scoreRecord.attempts;
      const question = response.data.nextQuestion._id;

      // Update states
      setImages(imagesArray);
      setScore(score);
      setAttempts(attempts);
      setQuestionId(question)

      console.log("Images:", imagesArray);
      console.log("Score:", score);
      console.log("Attempts:", attempts);
      console.log("questions:", question);
    } catch (error) {
      console.error("Error fetching images:", error);
    }
  };

  const handleSkip = () => {
  };

  const requestHint = async () => {
    if (hintRequests < 2) {
      try {
        const response = await axios.post(`${url}/request-hint`, {
          userId: userId,
          questionId: questionId,
        });
        if (response.data && response.data.hint) {
          const newHint = response.data.hint;
          setHints((prevHints) => {
            const updatedHints = [...prevHints];
            updatedHints[hintRequests] = newHint;
            return updatedHints;
          });
          setHintRequests((prevRequests) => prevRequests + 1);
          setError("");
          // Deduct points based on hint requests
          if (hintRequests === 0 && questionScore >= 30) {
            setQuestionScore((prevScore) => prevScore - 30);
          } else if (hintRequests === 1 && questionScore >= 50) {
            setQuestionScore((prevScore) => prevScore - 50);
          }
        }
      } catch (error) {
        setError(error.response?.data?.error || "Failed to fetch the hint");
      }
    }
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="quiz-container">
      <header className="score-header">
        <h1 className="challenge-name">{challengeName}</h1>
        <div className="score-attempts-container">
          <h2 className="score">Score: {score.toFixed(2)}</h2>
          <h2 className="attempts">Attempts: {attempts}</h2>
        </div>
      </header>
      <div className="content-container">
        {/* <div className="images-container">
          {images
            .slice(submitCount * 4, (submitCount + 1) * 4)
            .map((image, index) => (
              <img
                key={index}
                src={`/images/${image}`}
                alt={`Quiz ${index}`}
                className="quiz-image"
              />
            ))}
        </div> */}
        <div className="images-container">
  {displayedImages.length > 0 ? (
    displayedImages.map((image, index) => (
      <img
        key={index}
        src={`/images/${image}`}
        alt={`Quiz ${index}`}
        className="quiz-image"
      />
    ))
  ) : (
    <p>No images to display</p>
  )}
</div>

        <div className="hints-container">
          <p className={`hint ${hintRequests < 1 ? "blur" : ""}`}>
            {hintRequests > 0 ? `Hint 1: ${hints[0]}` : "Hint 1: ???"}
          </p>
          <p className={`hint ${hintRequests < 2 ? "blur" : ""}`}>
            {hintRequests > 1 ? `Hint 2: ${hints[1]}` : "Hint 2: ???"}
          </p>
          <button
            onClick={requestHint}
            className="unlock-button"
            disabled={hintRequests === 2}
          >
            {hintRequests === 0
              ? "Request Hint (-30 points)"
              : "Request Hint (-50 points)"}
          </button>
        </div>
      </div>
      <div className="bottom-container">
        <button onClick={handleSkip} className="skip-button">
          Skip
        </button>
        <div className="">
          <input
            type="text"
            placeholder="Anwer"
            className="answer-container"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <button onClick={handleNext} className="skip-button">
            NEXT
          </button>
        </div>
        {/* <Answer onSubmit={handleNext} answer={answer} setAnswer={setAnswer} /> */}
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
  );
}

export default Quiz;
