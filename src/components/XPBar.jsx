import './XPBar.css'

function XPBar({ level, xpIntoLevel, xpForNextLevel }) {
  const percent = Math.min(100, Math.round((xpIntoLevel / xpForNextLevel) * 100))

  return (
    <div className="xp-bar">
      <div className="xp-bar__labels">
        <span>Level {level}</span>
        <span>
          {xpIntoLevel} / {xpForNextLevel} XP
        </span>
      </div>
      <div
        className="progress xp-bar__track"
        role="progressbar"
        aria-label={`Progress through level ${level}`}
        aria-valuemin={0}
        aria-valuemax={xpForNextLevel}
        aria-valuenow={xpIntoLevel}
      >
        <div className="progress__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

export default XPBar
