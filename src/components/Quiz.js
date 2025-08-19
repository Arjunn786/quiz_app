import React from 'react';
import Question from './Question';
import Scoreboard from './Scoreboard';
import Result from './Result';
import ProgressBar from './ProgressBar';
import { useQuiz } from '../context/QuizContext';

const Quiz = () => {
  const { showResult } = useQuiz();
  
  return (
    <div className="quiz-container">
      <h1>Quiz App</h1>
      {!showResult ? (
        <>
          <ProgressBar />
          <Scoreboard />
          <Question />
        </>
      ) : (
        <Result />
      )}
    </div>
  );
};

export default Quiz;