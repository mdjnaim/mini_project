import { useState } from 'react'
import './App.css'
import questions from './data/questions'
import QuestionCard from './QuestionCard'
import Result from './Result'
import ProgressBar from './ProgressBar'
import WelcomeScreen from './WelcomeScreen'

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [quizQuestions, setQuizQuestions] = useState([])
  const [started, setStarted] = useState(false)

  const handleStart = (topic, count) => {
    // topic অনুযায়ী filter করো
    let filtered = topic === 'All'
      ? questions
      : questions.filter((q) => q.topic === topic)

    // যদি count এর চেয়ে কম question থাকে
    if (filtered.length < count) count = filtered.length

    // randomly shuffle করো
    const shuffled = [...filtered].sort(() => Math.random() - 0.5)

    // count অনুযায়ী নাও
    setQuizQuestions(shuffled.slice(0, count))
    setStarted(true)
  }

  const question = quizQuestions[currentQuestion]

  const handleOptionClick = (option) => {
    if (selectedOption) return
    setSelectedOption(option)
    if (option === question.answer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (!selectedOption) return
    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedOption(null)
    } else {
      setShowResult(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setScore(0)
    setSelectedOption(null)
    setShowResult(false)
    setQuizQuestions([])
    setStarted(false)
  }

  if (!started) {
    return (
      <div className="container">
        <h1>Quiz App</h1>
        <WelcomeScreen onStart={handleStart} />
      </div>
    )
  }

  if (showResult) {
    return (
      <div className="container">
        <h1>Quiz App</h1>
        <Result
          score={score}
          total={quizQuestions.length}
          onRestart={handleRestart}
        />
      </div>
    )
  }

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <ProgressBar
        current={currentQuestion}
        total={quizQuestions.length}
      />
      <div className="quiz-box">
        <QuestionCard
          question={question}
          currentQuestion={currentQuestion}
          total={quizQuestions.length}
          selectedOption={selectedOption}
          onOptionClick={handleOptionClick}
        />
        <div className="footer">
          <p className="score">Score: {score}</p>
          <button className="next-btn" onClick={handleNext}>Next</button>
        </div>
      </div>
    </div>
  )
}

export default App