function Result({ score, total, onRestart }) {
  return (
    <div className="quiz-box">
      <h2>Quiz Completed! 🎉</h2>
      <p className="final-score">
        Your Score: {score} / {total}
      </p>
      <button className="next-btn" onClick={onRestart}>
        Play Again
      </button>
    </div>
  )
}

export default Result