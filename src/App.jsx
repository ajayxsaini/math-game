import React, { useState, useEffect } from 'react'
import WaterGlass from './components/WaterGlass'
import MathGame from './components/MathGame'
import './App.css'

export default function App() {
  const [score, setScore] = useState(0)
  const [questionNumber, setQuestionNumber] = useState(1)
  const [waterPercentage, setWaterPercentage] = useState(0)
  const [correctAnswer, setCorrectAnswer] = useState(0)
  const [options, setOptions] = useState([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [isCorrect, setIsCorrect] = useState(false)

  // Generate a new question based on water percentage
  const generateQuestion = () => {
    // Generate a random percentage between 10 and 90
    const percentage = Math.floor(Math.random() * 81) + 10

    // Generate a wrong option (ensure it's different)
    let wrongOption = Math.floor(Math.random() * 91)
    while (wrongOption === percentage) {
      wrongOption = Math.floor(Math.random() * 91)
    }

    const answerOptions = [percentage, wrongOption].sort(() => Math.random() - 0.5)

    setWaterPercentage(percentage)
    setCorrectAnswer(percentage)
    setOptions(answerOptions)
    setShowFeedback(false)
    setFeedbackMessage('')
    setIsCorrect(false)
  }

  // Initialize first question
  useEffect(() => {
    generateQuestion()
  }, [])

  const handleAnswer = (selectedOption) => {
    if (selectedOption === correctAnswer) {
      setScore(score + 1)
      setIsCorrect(true)
      setFeedbackMessage('🎉 Correct! Great job!')
    } else {
      setIsCorrect(false)
      setFeedbackMessage(`❌ Wrong! The correct answer is ${correctAnswer}%`)
    }
    setShowFeedback(true)
  }

  const handleNextQuestion = () => {
    setQuestionNumber(questionNumber + 1)
    generateQuestion()
  }

  // Calculate cumulative water fill based on total score
  const cumulativeWaterFill = Math.min((score / 20) * 100, 100)

  return (
    <div className="app">
      <WaterGlass fillPercentage={waterPercentage} showLabel={false} />
      <MathGame
        question="What percentage of water is in the glass?"
        options={options}
        onAnswer={handleAnswer}
        score={score}
        questionNumber={questionNumber}
        showFeedback={showFeedback}
        feedbackMessage={feedbackMessage}
        isCorrect={isCorrect}
        onNextQuestion={handleNextQuestion}
        isCumulativeGame={true}
        cumulativeWaterFill={cumulativeWaterFill}
      />
    </div>
  )
}
