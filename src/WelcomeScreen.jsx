import { useState } from 'react'

const topics = ['All', 'General Knowledge', 'Science', 'Math', 'Bangladesh', 'Technology', 'Sports']
const counts = [5, 10, 15, 20, 25, 50]

function WelcomeScreen({ onStart }) {
  const [selectedTopic, setSelectedTopic] = useState('All')
  const [selectedCount, setSelectedCount] = useState(10)

  return (
    <div className="quiz-box">
      <h2>Welcome to Quiz App! 🧠</h2>

      <div className="welcome-section">
        <p className="welcome-label">Select Topic:</p>
        <div className="topic-grid">
          {topics.map((topic) => (
            <button
              key={topic}
              className={selectedTopic === topic ? 'topic-btn active' : 'topic-btn'}
              onClick={() => setSelectedTopic(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      <div className="welcome-section">
        <p className="welcome-label">Number of Questions:</p>
        <div className="count-grid">
          {counts.map((count) => (
            <button
              key={count}
              className={selectedCount === count ? 'count-btn active' : 'count-btn'}
              onClick={() => setSelectedCount(count)}
            >
              {count}
            </button>
          ))}
        </div>
      </div>

      <button
        className="next-btn start-btn"
        onClick={() => onStart(selectedTopic, selectedCount)}
      >
        Start Quiz 🚀
      </button>
    </div>
  )
}

export default WelcomeScreen