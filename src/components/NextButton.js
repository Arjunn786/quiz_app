import React from 'react';
import { useQuiz } from '../context/QuizContext';

const NextButton = () => {
  const { selectedOption, nextQuestion, currentQuestionIndex, questions } = useQuiz();
  
  const handleNext = () => {
    nextQuestion();
  };
  
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const buttonText = isLastQuestion ? 'Finish Quiz' : 'Next Question';
  
  return (
    <button 
      className="next-button"
      onClick={handleNext}
      disabled={!selectedOption}
    >
      {buttonText}
    </button>
  );
};

export default NextButton;