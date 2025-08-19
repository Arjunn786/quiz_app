import React from 'react';
import { useQuiz } from '../context/QuizContext';

const Option = ({ option }) => {
  const { selectedOption, selectOption } = useQuiz();
  
  const handleClick = () => {
    selectOption(option);
  };
  
  const isSelected = selectedOption === option;
  
  return (
    <button 
      className={`option-button ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
    >
      {option}
    </button>
  );
};

export default Option;