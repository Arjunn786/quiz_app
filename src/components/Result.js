import React from 'react';
import { useQuiz } from '../context/QuizContext';

const Result = () => {
  const { score, questions, restartQuiz } = useQuiz();
  
  const totalQuestions = questions.length;
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getResultMessage = () => {
    if (percentage >= 80) return "Excellent! 🎉";
    if (percentage >= 60) return "Good job! 👍";
    if (percentage >= 40) return "Not bad! 👌";
    return "Keep practicing! 💪";
  };
  
  return (
    <div className="result-container">
      <h2>Quiz Complete!</h2>
      <div className="result-score">
        <h3>Your Score: {score} out of {totalQuestions}</h3>
        <h3>Percentage: {percentage}%</h3>
        <p className="result-message">{getResultMessage()}</p>
      </div>
      <button className="restart-button" onClick={restartQuiz}>
        Restart Quiz
      </button>
    </div>
  );
};

export default Result;