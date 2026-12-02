import { useState } from 'react'
import { usePlayer } from '../context/PlayerContext'
import { bounties } from '../data/bounties'
import Placeholder from './Placeholder'
import './BountyBoard.css'

const TILT = {
  legendary: '1deg',
  left: '-4deg',
  right: '3.5deg',
}

function Poster({ bounty, index, accepted, flaring, onToggle }) {
  const tilt = bounty.legendary ? TILT.legendary : index === 0 ? TILT.left : TILT.right

  return (
    <button
      type="button"
      className={`poster ${bounty.legendary ? 'poster--legendary' : 'poster--side'} ${
        flaring ? 'poster--flare' : ''
      }`}
      style={{ '--tilt': tilt }}
      aria-pressed={accepted}
      onClick={() => onToggle(bounty)}
    >
      <span className="poster__pin" aria-hidden="true" />
      <span className="poster__rank">{bounty.rank}</span>
      <span className="poster__title">{bounty.title}</span>
      <Placeholder
        as="span"
        tone="ghost"
        className="poster__art"
        label={bounty.legendary ? 'PIXEL ART: legendary relic' : 'ICON'}
        description={
          bounty.legendary
            ? 'Placeholder for pixel art of a legendary relic'
            : `Placeholder for an icon on the ${bounty.rank} request`
        }
      />
      <span className="poster__text">{bounty.text}</span>
      <span className="poster__divider" aria-hidden="true" />
      <span className="poster__reward-label">Reward</span>
      <span className="poster__reward">+{bounty.reward} XP</span>
      <span className="poster__depth">Depth: {bounty.depth}</span>

      {accepted && (
        <span className="poster__stamp" aria-hidden="true">
          ACCEPTED
        </span>
      )}
      {flaring && (
        <span className="poster__xp-popup" aria-hidden="true">
          +{bounty.reward} XP
        </span>
      )}
    </button>
  )
}

function BountyBoard() {
  const { acceptLegendaryBounty } = usePlayer()
  const [accepted, setAccepted] = useState({})
  const [flaringId, setFlaringId] = useState(null)

  function handleToggle(bounty) {
    const nowAccepted = !accepted[bounty.id]
    setAccepted((prev) => ({ ...prev, [bounty.id]: nowAccepted }))
    if (nowAccepted && bounty.legendary) {
      acceptLegendaryBounty()
      setFlaringId(bounty.id)
      setTimeout(() => setFlaringId(null), 1000)
    }
  }

  return (
    <section className="bounty-board-section" aria-labelledby="bounty-board-heading">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Delvers' guild board</p>
          <h2 id="bounty-board-heading">Why delve into AI?</h2>
          <p>Requests from the guild. The deeper you go, the greater the relic.</p>
        </div>

        <div className="guild-board">
          <div className="guild-board__plaque">Delve requests</div>
          <Placeholder
            label="PIXEL ART: rope / climbing gear"
            description="Placeholder for pixel art of a rope and climbing gear hanging from the sign"
            tone="ghost"
            width="170px"
            height="46px"
            className="guild-board__rope"
          />

          <div className="guild-board__posters">
            {bounties.map((bounty, index) => (
              <Poster
                key={bounty.id}
                bounty={bounty}
                index={index}
                accepted={Boolean(accepted[bounty.id])}
                flaring={flaringId === bounty.id}
                onToggle={handleToggle}
              />
            ))}
          </div>
        </div>

        <p className="guild-board__hint">Click a request to accept it</p>
      </div>
    </section>
  )
}

export default BountyBoard
