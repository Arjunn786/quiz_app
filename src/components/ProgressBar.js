import React from 'react';
import { useQuiz } from '../context/QuizContext';

const ProgressBar = () => {
  const { currentQuestionIndex, questions } = useQuiz();
  
  const progress = (currentQuestionIndex / questions.length) * 100;
  
  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="progress-text">
        Progress: {currentQuestionIndex} / {questions.length} questions completed
      </p>
    </div>
  );
};

export default ProgressBar;