import "./quiz.css";
import { useState, useEffect, useContext } from "react";
import Popup from "./popup.jsx";
import axios from "axios";
import { AppContext } from "../context/AppContext.jsx";
import QuizEndCard from "./quizEndCard.jsx";
import Loader from "../Loader.jsx";
import toast, { Toaster } from "react-hot-toast";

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
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingNextSubmit, setIsLoadingNextSubmit] = useState(false);
  const [isLoadingSkip, setIsLoadingSkip] = useState(false);
  const [isLoadingHint, setIsLoadingHint] = useState(false);

  const { userData, getUserData } = useContext(AppContext);

  useEffect(() => {
    if (!userData) {
      getUserData();
    }
  }, [userData, getUserData]);
  useEffect(() => {
  console.log("IMAGES STATE:", images);
}, [images]);


  const handleStart = async () => {
    setIsLoading(true);
    const response = await axios.get("/question/start");
    setIsLoading(false);
    const imagesArray = response.data.question.images;
    setImages(imagesArray);
    setChallengeNo(response.data.question.order);
    setChallengeDifficulty(response.data.question.Difficulty);
    setQuestionId(response.data.question._id);
    setScore(response.data.totalScore);
    setAttempts(response.data.scoreRecord[0]?.attempts);
    setIsLast(response.data.question.isLast);
    setHints(response.data.hints);
  };

  const handleNext = async () => {
  try {
    if (answer.trim() === "") {
      toast.error("Please enter your answer");
      return;
    }
    setIsLoadingNextSubmit(true);
    
    console.log("Sending request:", {
      challengeNo,
      questionId,
      userAnswer: answer
    });
    
    const response = await axios.post(`/question/next/${challengeNo}`, {
      questionId: questionId,
      userAnswer: answer,
    });

    console.log("Response received:", response.data);

    const data = response.data;

    // 1. Check if backend says we are done
    if (data.quizEnd) {
      setQuizEnd(true);
      setScore(data.totalScore);
      return;
    }

    // 2. Identify if we actually moved to a new question
    const isNewQuestion = data.nextQuestion._id !== questionId;

    if (isNewQuestion) {
      toast.success("Correct! Next Challenge...");
      setHints([]); // Clear hints for new question
      setAnswer(""); // Clear input
    } else {
      toast.error("Incorrect answer. Try again!");
      // We don't clear the answer here so the user can edit it
    }

    // 3. Update all states with the new (or same) question data
    setImages(data.nextQuestion.images);
    setScore(data.totalScore);
    setQuestionId(data.nextQuestion._id);
    setChallengeNo(data.nextQuestion.order);
    setChallengeDifficulty(data.nextQuestion.Difficulty);
    setIsLast(data.nextQuestion.isLast);
    
    // Safety check for attempts
    setAttempts(data.scoreRecord?.attempts || 0);

  } catch (error) {
    console.error("Next Error - Full:", error);
    console.error("Response data:", error.response?.data);
    console.error("Response status:", error.response?.status);
    toast.error(error.response?.data?.error || error.response?.data?.message || "Submission failed");
  } finally {
    setIsLoadingNextSubmit(false);
  }
};

  const handleSkip = async () => {
    try {
      setIsLoadingSkip(true);
      const response = await axios.post(`/question/skip/${challengeNo}`, {
        questionId: questionId,
      });

      // Extract the data from the response
      const imagesArray = response.data.nextQuestion?.images;
      const question = response.data.nextQuestion?._id;
      const attempts =
        question === questionId ? response.data.scoreRecord.attempts : 0;

      if (response.data.quizEnd) {
        setQuizEnd(true);
        const score = response.data.totalScore;
        setScore(score);
      }
      // Update states
      setImages(imagesArray);
      setAttempts(attempts);
      setQuestionId(question);
      setChallengeNo(response.data.nextQuestion?.order);
      setChallengeDifficulty(response.data.nextQuestion?.Difficulty);
      setIsLast(response.data.nextQuestion?.isLast);
      setHints([]);

      console.log("Images:", imagesArray);
      console.log("Score:", score);
      console.log("Attempts:", attempts);
      console.log("questions:", question);
    } catch (error) {
      console.error("Error fetching images:", error);
    } finally {
      setIsLoadingSkip(false);
    }
  };

  const requestHint = async () => {
    if (hints.length < 2) {
      try {
        setIsLoadingHint(true);
        const response = await axios.post(`/question/request-hint`, {
          questionId: questionId,
        });

        if (response.data && response.data.hint) {
          const newHint = response.data.hint;
          setHints((prevHints) => [...prevHints, newHint]);
          setScore(response.data.totalScore);
        }
      } catch (error) {
        setError(error.response?.data?.error || "Failed to fetch the hint");
      } finally {
        setIsLoadingHint(false);
      }
    } else {
      setError("You have already requested 2 hints for this question");
    }
  };

  const handleSubmit = async () => {
  try {
    if (answer.trim() === "") {
      toast.error("Please enter your answer");
      return;
    }
    
    setIsLoadingNextSubmit(true);
    
    console.log("Submitting:", {
      challengeNo,
      questionId,
      userAnswer: answer
    });
    
    const response = await axios.post(`/question/submit/${challengeNo}`, {
      questionId: questionId,
      userAnswer: answer,
    });

    console.log("Submit response:", response.data);

    if (response.data.quizEnd) {
      toast.success("Quiz completed!");
      setQuizEnd(true);
      setScore(response.data.totalScore);
      setAnswer("");
    } else {
      // This shouldn't happen if it's the last question
      // but handle it anyway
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
      setHints([]);
      setAnswer("");
      
      toast.success("Answer submitted!");
    }
  } catch (error) {
    console.error("Submit Error:", error);
    console.error("Response data:", error.response?.data);
    toast.error(error.response?.data?.error || error.response?.data?.message || "Failed to submit the answer");
  } finally {
    setIsLoadingNextSubmit(false);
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
        <div className="quiz-page">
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
                  src={image.startsWith("http") ? image : `/images/${image}`}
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
                {isLoadingHint && <Loader />}
              </button>
            </div>
          </div>
          <div className="bottom-container">
            <button onClick={handleSkip} className="skip-button">
              Skip
              {isLoadingSkip && <Loader />}
            </button>
            <form
              className="answer-container"
              onSubmit={(e) => {
                e.preventDefault();
                if (isLast) {
                  handleSubmit();
                } else {
                  handleNext();
                }
              }}
            >
              <input
                type="text"
                value={answer}
                onChange={handleAnswerChange}
                placeholder="Write your answer"
                className="answer-input"
              />
              <button type="submit" className="submit-button">
                {isLast ? "Submit" : "Next"}
                {isLoadingNextSubmit && <Loader />}
              </button>
            </form>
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
        </div>
      ) : (
        <div className="start-container">
          <button onClick={handleStart} className="submit-button">
            {userData.lastQuestionOrder === 0
              ? "Start the Quiz 🚀"
              : "Resume the Quiz 🚀"}
            {isLoading && <Loader size={16} />}
          </button>
          <p>Welcome to the Decrypt Quiz! Here are the instructions:</p>
          <ul>
            <li>
              <p>
                This quiz is not just about movies! There are 5 exciting
                categories: <span>TV Shows / Movies / Sitcoms</span>,
                <span> Famous Personalities</span>,<span> Technology</span>,
                <span> Sports</span>, and
                <span> Gaming</span>. Explore them all!
              </p>
            </li>
            <li>
              The answers will be checked against all possible valid logical
              combinations of uppercase and lowercase letters in the name.
            </li>
            <li>
              It is preffered to use laptop or desktop for better experience.
            </li>
            <li>
              Examples of valid answers:
              <ul>
                <li>
                  "Ocean Breeze", "OCEAN BREEZE", "ocean breeze", "Ocean
                  breeze".
                </li>
                <li>"Golden Hour", "GOLDEN HOUR", "golden hour".</li>
                <li>
                  "7 Wonders", "7 wonders", "7 WONDERS", "SEVEN WONDERS", "seven
                  wonders", "Seven Wonders".
                </li>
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
            <li>
              <br />
              <p>
                Your progress will be saved, and the score is calculated in the
                backend, ensuring no tampering is possible. Play fair and enjoy!
              </p>
            </li>
            <li>
              <p>
                You can read these instructions anytime by refreshing your quiz
                page.
              </p>
            </li>
          </ul>
          <p>Good luck and enjoy the quiz! 🚀</p>
        </div>
      )}
      <Toaster />
    </>
  );
}

export default Quiz;
