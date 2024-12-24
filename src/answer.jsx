import { useEffect } from 'react';
import PropTypes from 'prop-types';
import './App.css';

function Answer({ onSubmit, answer, setAnswer }) {

    useEffect(() => {
        setAnswer("");
    }, [setAnswer]);

    function handleAnswerChange(event) {
        setAnswer(event.target.value);
    }

    function handleSubmit() {
        localStorage.setItem('answer', answer);
        console.log('Answer submitted:', answer);
        onSubmit(answer);
        setAnswer("");
    }

    return (
        <div className="answer-container">
            <input 
                type="text"
                value={answer} 
                onChange={handleAnswerChange} 
                placeholder="Write your answer" 
                className="answer-input"
            />
            <button onClick={handleSubmit} className="submit-button">Submit</button>
        </div>
    );
}

Answer.propTypes = {
    onSubmit: PropTypes.func.isRequired,
    answer: PropTypes.string.isRequired,
    setAnswer: PropTypes.func.isRequired,
};

export default Answer;
