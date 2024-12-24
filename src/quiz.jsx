import { useState, useEffect } from 'react';
import './App.css';
import Answer from './answer.jsx';
import Popup from './popup.jsx';

function Quiz() {
    const [submitCount, setSubmitCount] = useState(0);
    const [images, setImages] = useState([]);
    const [score, setScore] = useState(100);
    const [challengeName] = useState("Sample Challenge");
    const [answer, setAnswer] = useState("");
    const [attempts, setAttempts] = useState(0);
    const [showPopup, setShowPopup] = useState(false);
    const [hintRequests, setHintRequests] = useState(0);
    const correctAnswer = "correct"; // Dummy correct answer
    const initialQuestionScore = 100; // Initial score for each question
    const [questionScore, setQuestionScore] = useState(initialQuestionScore);

    useEffect(() => {
        const storedImages = [
            '/images/image1.jpeg',
            '/images/image2.jpeg',
            '/images/image3.jpeg',
            '/images/image4.jpeg',
            '/images/image5.jpeg',
            '/images/image6.jpeg',
            '/images/image7.jpeg',
            '/images/image8.jpeg',
            '/images/image9.jpeg',
            '/images/image10.jpeg',
            '/images/image11.jpeg',
            '/images/image12.jpeg'
        ];
        setImages(storedImages);
    }, []);

    const handleSubmit = (answer) => {
        if (answer.toLowerCase() === correctAnswer.toLowerCase()) {
            setSubmitCount(prevCount => prevCount + 1);
            setScore(prevScore => prevScore + questionScore);
            setAttempts(0);
            setAnswer("");
            setQuestionScore(initialQuestionScore); // Reset question score for the next question
            setHintRequests(0);
        } else {
            setAttempts(prevAttempts => prevAttempts + 1);
            setQuestionScore(prevScore => prevScore * 0.9); // Reduce question score by 10%
            setShowPopup(true);
        }
        console.log('Answer submitted:', answer);
    };

    const handleSkip = () => {
        setSubmitCount(prevCount => prevCount + 1);
        setAnswer("");
        setAttempts(0);
        setQuestionScore(initialQuestionScore); // Reset question score for the next question
        setHintRequests(0);
    };

    const requestHint = () => {
        if (hintRequests < 2) {
            setHintRequests(prevRequests => prevRequests + 1);
            if (hintRequests === 0 && questionScore >= 30) {
                setQuestionScore(prevScore => prevScore - 30);
            } else if (hintRequests === 1 && questionScore >= 50) {
                setQuestionScore(prevScore => prevScore - 50);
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
                <div className="images-container">
                    {images.slice(submitCount * 4, (submitCount + 1) * 4).map((image, index) => (
                        <img key={index} src={image} alt={`Quiz ${index}`} className="quiz-image" />
                    ))}
                </div>
                <div className="hints-container">
                    <div className={`hint ${hintRequests === 0 ? 'blur' : ''}`}>
                        {hintRequests === 0 ? "Hints here" : hintRequests === 1 ? "Hint 1: This is hint 1 text." : "Hint 2: This is hint 2 text."}
                    </div>
                    {hintRequests < 2 && (
                        <button onClick={requestHint} className="unlock-button">
                            {hintRequests === 0 ? "Request Hint (-30 points)" : "Request Hint (-50 points)"}
                        </button>
                    )}
                </div>
            </div>
            <div className="bottom-container">
                <div className="button-container">
                    <button onClick={handleSkip} className="skip-button">Skip</button>
                    <Answer onSubmit={handleSubmit} answer={answer} setAnswer={setAnswer} />
                </div>
            </div>
            {showPopup && <Popup attempts={attempts} closePopup={closePopup} questionScore={questionScore.toFixed(2)} hintRequests={hintRequests} score={score} />}
        </div>
    );
}

export default Quiz;
