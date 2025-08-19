import React, { createContext, useContext, useReducer } from 'react';

const QuizContext = createContext();

const initialState = {
  questions: [
    {
      id: 1,
      question: "What is the capital of France?",
      options: ["Paris", "Berlin", "Madrid", "Rome"],
      answer: "Paris"
    },
    {
      id: 2,
      question: "Which language is used in React?",
      options: ["Python", "JavaScript", "C++", "Java"],
      answer: "JavaScript"
    },
    {
      id: 3,
      question: "What does CSS stand for?",
      options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
      answer: "Cascading Style Sheets"
    },
    {
      id: 4,
      question: "Which of the following is a JavaScript framework?",
      options: ["React", "Laravel", "Django", "Flask"],
      answer: "React"
    }
  ],
  currentQuestionIndex: 0,
  score: 0,
  selectedOption: '',
  isQuizComplete: false,
  showResult: false
};

const quizReducer = (state, action) => {
  switch (action.type) {
    case 'SELECT_OPTION':
      return {
        ...state,
        selectedOption: action.payload
      };
    
    case 'NEXT_QUESTION':
      const isCorrect = state.selectedOption === state.questions[state.currentQuestionIndex].answer;
      const newScore = isCorrect ? state.score + 1 : state.score;
      const nextIndex = state.currentQuestionIndex + 1;
      const isComplete = nextIndex >= state.questions.length;
      
      return {
        ...state,
        score: newScore,
        currentQuestionIndex: nextIndex,
        selectedOption: '',
        isQuizComplete: isComplete,
        showResult: isComplete
      };
    
    case 'RESTART_QUIZ':
      return {
        ...initialState
      };
    
    default:
      return state;
  }
};

export const QuizProvider = ({ children }) => {
  const [state, dispatch] = useReducer(quizReducer, initialState);
  
  const selectOption = (option) => {
    dispatch({ type: 'SELECT_OPTION', payload: option });
  };
  
  const nextQuestion = () => {
    dispatch({ type: 'NEXT_QUESTION' });
  };
  
  const restartQuiz = () => {
    dispatch({ type: 'RESTART_QUIZ' });
  };
  
  const value = {
    ...state,
    selectOption,
    nextQuestion,
    restartQuiz
  };
  
  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};