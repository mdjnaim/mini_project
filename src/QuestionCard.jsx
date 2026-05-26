function QuestionCard({ question, currentQuestion, total, selectedOption, onOptionClick }) {

  const getOptionClass = (option) => {
    if (!selectedOption) return 'option'
    if (option === question.answer) return 'option correct'
    if (option === selectedOption) return 'option wrong'
    return 'option'
  }

  return (
    <div>
      <p className="question-number">
        Question {currentQuestion + 1} of {total}
      </p>
      <h2 className="question">{question.question}</h2>
      <div className="options">
        {question.options.map((option) => (
          <button
            key={option}
            className={getOptionClass(option)}
            onClick={() => onOptionClick(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}

export default QuestionCard