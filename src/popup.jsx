import PropTypes from 'prop-types';
import './App.css';

function Popup({ attempts, closePopup, questionScore, hintRequests, score }) {
    const hintPenalty = hintRequests === 1 ? 30 : hintRequests === 2 ? 80 : 0; // 30 for first hint, 50 for second hint
    const attemptPenalty = attempts > 0 ? (questionScore / Math.pow(0.9, attempts)) - questionScore : 0; // Aprrox cost for attempt,need to change
    const totalPenalty = hintPenalty + attemptPenalty;

    return (
        <div className="popup-container">
            <div className="popup-content">
                <h2>Incorrect Answer</h2>
                <p>Your score for this question has been reduced to {questionScore} points.</p>
                <p>Attempts: {attempts}</p>
                <p>Hints used: {hintRequests}</p>
                <p>Total Penalty: {totalPenalty.toFixed(2)} points</p>
                <p>Current Score: {score.toFixed(2)}</p>
                <button onClick={closePopup} className="close-button">Close</button>
            </div>
        </div>
    );
}

Popup.propTypes = {
    attempts: PropTypes.number.isRequired,
    closePopup: PropTypes.func.isRequired,
    questionScore: PropTypes.string.isRequired,
    hintRequests: PropTypes.number.isRequired,
    score: PropTypes.number.isRequired,
};

export default Popup;
