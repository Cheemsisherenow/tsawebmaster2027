import './RopeProgress.css'

// Course progress drawn as a rope; the climber slides down as sections are cleared.
function RopeProgress({ done, total }) {
  const percent = total ? Math.round((done / total) * 100) : 0

  return (
    <div
      className="rope"
      role="progressbar"
      aria-label="Course descent"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      aria-valuetext={`${done} of ${total} sections cleared`}
    >
      <span className="rope__label" aria-hidden="true">
        {done}/{total}
      </span>
      <div className="rope__track" aria-hidden="true">
        <div className="rope__fill" style={{ height: `${percent}%` }} />
        <span className="rope__climber" style={{ top: `${percent}%` }} />
      </div>
      <span className="rope__label" aria-hidden="true">
        {percent === 100 ? 'Cleared' : 'Depth'}
      </span>
    </div>
  )
}

export default RopeProgress
