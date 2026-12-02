import { useId } from 'react'
import { Link } from 'react-router-dom'
import DifficultyMeter from './DifficultyMeter'
import Placeholder from './Placeholder'
import './LayerCard.css'

// A course card drawn as a dungeon door.
function LayerCard({ layer, course }) {
  const titleId = useId()
  const isFinal = Boolean(layer.final)
  const doorLabel = isFinal ? 'PIXEL ART: final boss gate' : `PIXEL ART: dungeon door, layer ${layer.number}`

  return (
    <article className={`door-card ${isFinal ? 'door-card--final' : ''}`} aria-labelledby={titleId}>
      <div className="door-card__arch">
        <span className="door-card__plaque">{isFinal ? 'FINAL DEPTH' : `LAYER ${layer.number}`}</span>
        <span className="door-card__sconce door-card__sconce--left" aria-hidden="true">
          <span className="door-card__flame" />
        </span>
        <span className="door-card__sconce door-card__sconce--right" aria-hidden="true">
          <span className="door-card__flame" />
        </span>
        {isFinal && (
          <span className="door-card__cracks" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
        )}
        <div className="door-card__frame">
          <div className="door-card__doorway">
            <Placeholder label={doorLabel} tone="ghost" className="door-card__door-art" />
          </div>
        </div>
      </div>

      <div className="door-card__body">
        <h3 id={titleId} className="door-card__title">
          {course.title}
        </h3>
        <p className="door-card__desc">{course.description}</p>
        <div className="door-card__danger">
          <span>Difficulty</span>
          <DifficultyMeter value={layer.difficulty} />
        </div>
        <p className="door-card__meta">
          <span>{course.sections.length} sections</span>
          <span className="door-card__xp">+{course.xpReward} XP</span>
        </p>
        <Link to={`/layers/${course.slug}`} className="btn btn--primary btn--small door-card__enter">
          Enter<span className="visually-hidden">: {course.title}</span>
        </Link>
      </div>
    </article>
  )
}

export default LayerCard
