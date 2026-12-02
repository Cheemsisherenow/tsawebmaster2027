import { MAX_DIFFICULTY } from '../data/layers'
import './DifficultyMeter.css'

function DifficultyMeter({ value }) {
  return (
    <span className="meter" role="img" aria-label={`Difficulty ${value} of ${MAX_DIFFICULTY}`}>
      {Array.from({ length: MAX_DIFFICULTY }, (_, i) => (
        <span key={i} className={`meter__pip ${i < value ? 'is-lit' : ''}`} />
      ))}
    </span>
  )
}

export default DifficultyMeter
