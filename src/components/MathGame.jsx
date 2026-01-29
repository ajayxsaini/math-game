import React from 'react'
import './MathGame.css'

export default function MathGame({ question, options, onAnswer, score, questionNumber, showFeedback, feedbackMessage, isCorrect, onNextQuestion, isCumulativeGame, cumulativeWaterFill }) {
  return (
    <div className="game-container">
      <div className="header">
        <h1>Water Glass Game</h1>
        <div className="score">Score: {score}</div>
      </div>

      <div className="question-card">
        <div className="question-number">Question {questionNumber}</div>
        <div className="question-text">{question}</div>
      </div>

      <div className="options-container">
        {options.map((option, index) => (
          <button
            key={index}
            className="option-button"
            onClick={() => onAnswer(option)}
            disabled={showFeedback}
          >
            {option}%
          </button>
        ))}
      </div>

      {showFeedback && (
        <div className={`feedback ${isCorrect ? 'correct-feedback' : 'incorrect-feedback'}`}>
          {feedbackMessage}
        </div>
      )}

      {showFeedback && (
        <button className="next-button" onClick={onNextQuestion}>
          Next Question
        </button>
      )}

      {isCumulativeGame && (
        <div className="cumulative-progress">
          <div className="progress-label">Overall Progress:</div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${cumulativeWaterFill}%` }}
            >
              {cumulativeWaterFill > 0 && <span className="progress-text">{Math.round(cumulativeWaterFill)}%</span>}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
