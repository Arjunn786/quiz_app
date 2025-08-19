# Quiz App

A React Quiz Application built with Context API for global state management.

## Features

- **Context API State Management**: All quiz state is managed globally using React Context
- **Dynamic Questions**: Display one question at a time with multiple choice options
- **Real-time Scoring**: Live score updates and progress tracking
- **Progress Bar**: Visual indicator of quiz completion
- **Result Summary**: Final score with percentage and motivational messages
- **Restart Functionality**: Reset and retake the quiz
- **Responsive Design**: Works on desktop and mobile devices

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view the app

## Quiz Flow

1. App loads with the first question
2. User selects an answer option
3. Click "Next Question" to proceed
4. Score updates automatically for correct answers
5. Progress bar shows completion status
6. Final results display score and percentage
7. Option to restart the quiz

## Components Structure

- **QuizContext**: Global state management
- **Quiz**: Main container component
- **Question**: Displays current question
- **Option**: Individual answer choice buttons
- **NextButton**: Navigation between questions
- **Scoreboard**: Live score display
- **ProgressBar**: Quiz completion indicator
- **Result**: Final score and restart option

## State Management

The app uses React Context API to manage:
- Questions array
- Current question index
- User's score
- Selected option
- Quiz completion status

This eliminates prop drilling and allows any component to access quiz state directly.