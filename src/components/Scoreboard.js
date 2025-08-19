import React from 'react';
import { useQuiz } from '../context/QuizContext';

const Scoreboard = () => {
  const { score, questions, currentQuestionIndex } = useQuiz();
  
  return (
    <div className="scoreboard">
      <p>Score: {score} / {currentQuestionIndex}</p>
      <p>Questions Answered: {currentQuestionIndex} / {questions.length}</p>
    </div>
  );
};

export default Scoreboard;