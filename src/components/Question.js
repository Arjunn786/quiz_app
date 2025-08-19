import React from 'react';
import Option from './Option';
import NextButton from './NextButton';
import { useQuiz } from '../context/QuizContext';

const Question = () => {
  const { questions, currentQuestionIndex } = useQuiz();
  
  if (!questions || currentQuestionIndex >= questions.length) {
    return null;
  }
  
  const currentQuestion = questions[currentQuestionIndex];
  
  return (
    <div className="question-container">
      <h2>Question {currentQuestionIndex + 1} of {questions.length}</h2>
      <div className="question-text">
        <h3>{currentQuestion.question}</h3>
      </div>
      <div className="options-container">
        {currentQuestion.options.map((option, index) => (
          <Option key={index} option={option} />
        ))}
      </div>
      <NextButton />
    </div>
  );
};

export default Question;