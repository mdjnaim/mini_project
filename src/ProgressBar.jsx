function ProgressBar({ current, total }) {
  const percentage = Math.round((current / total) * 100)

  return (
    <div className="progress-bar">
      <div
        className="progress-fill"
        style={{ width: `${percentage}%` }}
      />
      <p className="progress-text">{percentage}% Completed</p>
    </div>
  )
}

export default ProgressBar