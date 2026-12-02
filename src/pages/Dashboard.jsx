import { useState } from 'react'
import DepthGauge from '../components/DepthGauge'
import Placeholder from '../components/Placeholder'
import XPBar from '../components/XPBar'
import { usePlayer } from '../context/PlayerContext'
import { achievements } from '../data/achievements'
import { avatars } from '../data/avatars'
import { courses } from '../data/layers'
import { ranks } from '../data/ranks'
import './Dashboard.css'

function formatDate(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'Unknown'
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}

function ProfileEditor({ player, onSave, onCancel }) {
  const [form, setForm] = useState({
    displayName: player.displayName,
    bio: player.bio,
    avatarId: player.avatarId,
  })

  function handleSubmit(event) {
    event.preventDefault()
    onSave({ ...form, displayName: form.displayName.trim() || player.displayName })
  }

  return (
    <form className="profile-edit" onSubmit={handleSubmit}>
      <fieldset className="profile-edit__avatars">
        <legend className="field-label">Avatar</legend>
        <div className="avatar-grid">
          {avatars.map((avatar) => (
            <button
              type="button"
              key={avatar.id}
              className={`avatar-choice ${form.avatarId === avatar.id ? 'is-selected' : ''}`}
              aria-pressed={form.avatarId === avatar.id}
              aria-label={avatar.label}
              onClick={() => setForm((f) => ({ ...f, avatarId: avatar.id }))}
            >
              <Placeholder as="span" label={avatar.shortLabel} description={avatar.label} height="72px" />
            </button>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span className="field-label">Display name</span>
        <input
          type="text"
          value={form.displayName}
          maxLength={24}
          onChange={(e) => setForm((f) => ({ ...f, displayName: e.target.value }))}
        />
      </label>

      <label className="field">
        <span className="field-label">Bio</span>
        <textarea
          rows={3}
          maxLength={160}
          value={form.bio}
          onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
        />
      </label>

      <div className="button-row">
        <button type="submit" className="btn btn--primary btn--small">
          Save
        </button>
        <button type="button" className="btn btn--ghost btn--small" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

function Dashboard() {
  const { player, levelInfo, rank, nextRank, deepestLayer, unlockedIds, addXp, updateProfile, resetProgress } =
    usePlayer()
  const [isEditing, setIsEditing] = useState(false)
  const [isConfirmingReset, setIsConfirmingReset] = useState(false)

  const avatar = avatars.find((a) => a.id === player.avatarId) ?? avatars[0]
  const xpToNext = levelInfo.xpForNextLevel - levelInfo.xpIntoLevel
  const totalSections = courses.reduce((sum, c) => sum + c.sections.length, 0)

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <div className="container">
          <p className="eyebrow">Delver's log</p>
          <h1>Your dashboard</h1>
        </div>
      </header>

      <div className="container dash-grid">
        <section className="panel dash-span-2" aria-labelledby="profile-title">
          <h2 id="profile-title" className="panel__title">
            {isEditing ? 'Edit profile' : 'Profile'}
          </h2>
          {isEditing ? (
            <ProfileEditor
              player={player}
              onSave={(updates) => {
                updateProfile(updates)
                setIsEditing(false)
              }}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <div className="profile">
              <Placeholder label={avatar.label} width="132px" height="132px" className="profile__avatar" />
              <div className="profile__info">
                <p className="profile__name">{player.displayName}</p>
                <span className="tag tag--solid">{rank.title}</span>
                <p className="profile__bio">{player.bio}</p>
                <p className="text-muted">Joined {formatDate(player.joinDate)}</p>
                <button type="button" className="btn btn--secondary btn--small" onClick={() => setIsEditing(true)}>
                  Edit profile
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="panel" aria-labelledby="xp-title">
          <h2 id="xp-title" className="panel__title">
            Level &amp; XP
          </h2>
          <p className="level-big">
            <span className="visually-hidden">Current level: </span>
            LV {levelInfo.level}
          </p>
          <XPBar level={levelInfo.level} xpIntoLevel={levelInfo.xpIntoLevel} xpForNextLevel={levelInfo.xpForNextLevel} />
          <p className="xp-next">
            {xpToNext} XP to level {levelInfo.level + 1}
          </p>
          <button type="button" className="btn btn--primary btn--small" onClick={() => addXp(50)}>
            +50 XP (test)
          </button>
        </section>

        <section className="panel" aria-labelledby="depth-title">
          <h2 id="depth-title" className="panel__title">
            Depth reached
          </h2>
          <DepthGauge deepest={deepestLayer} />
        </section>

        <section className="panel dash-span-2" aria-labelledby="ranks-title">
          <h2 id="ranks-title" className="panel__title">
            Explorer ranks
          </h2>
          <p className="text-muted">
            {nextRank
              ? `Reach level ${nextRank.minLevel} to become a ${nextRank.title}.`
              : 'You hold the highest rank in the guild.'}
          </p>
          <ol className="rank-list">
            {ranks.map((r) => {
              const unlocked = levelInfo.level >= r.minLevel
              const isCurrent = r.id === rank.id
              return (
                <li
                  key={r.id}
                  className={`rank-item ${unlocked ? '' : 'is-locked'} ${isCurrent ? 'is-current' : ''}`}
                >
                  <Placeholder label={unlocked ? r.badgeLabel : 'LOCKED'} height="72px" />
                  <span className="rank-item__name">{r.name}</span>
                  <span className="rank-item__req">Level {r.minLevel}+</span>
                  <span className="rank-item__status">
                    {isCurrent ? 'Current' : unlocked ? 'Unlocked' : 'Locked'}
                  </span>
                </li>
              )
            })}
          </ol>
        </section>

        <section className="panel dash-span-2" aria-labelledby="relics-title">
          <h2 id="relics-title" className="panel__title">
            Relics
          </h2>
          <p className="text-muted">
            {unlockedIds.length} of {achievements.length} relics found.
          </p>
          <ul className="relic-grid">
            {achievements.map((a) => {
              const unlocked = unlockedIds.includes(a.id)
              return (
                <li key={a.id} className={`relic ${unlocked ? '' : 'is-locked'}`}>
                  <Placeholder label={unlocked ? `RELIC: ${a.name}` : 'LOCKED RELIC'} height="84px" />
                  <h3 className="relic__name">{a.name}</h3>
                  <p className="relic__desc">{a.description}</p>
                  <span className="relic__status">{unlocked ? 'Found' : 'Locked'}</span>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="panel" aria-labelledby="progress-title">
          <h2 id="progress-title" className="panel__title">
            Course progress
          </h2>
          <ul className="course-progress">
            {courses.map((course) => {
              const done = player.courseProgress[course.slug]?.completedSections.length ?? 0
              const total = course.sections.length
              return (
                <li key={course.slug}>
                  <div className="course-progress__label">
                    <span>
                      L{course.layerNumber} · {course.title}
                    </span>
                    <span>
                      {done}/{total}
                    </span>
                  </div>
                  <div
                    className="progress"
                    role="progressbar"
                    aria-label={`${course.title} progress`}
                    aria-valuemin={0}
                    aria-valuemax={total}
                    aria-valuenow={done}
                  >
                    <div className="progress__fill" style={{ width: `${(done / total) * 100}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="panel" aria-labelledby="stats-title">
          <h2 id="stats-title" className="panel__title">
            Stats
          </h2>
          <dl className="stats">
            <div>
              <dt>Total XP</dt>
              <dd>{player.totalXp}</dd>
            </div>
            <div>
              <dt>Lessons</dt>
              <dd>
                {player.lessonsCompleted}/{totalSections}
              </dd>
            </div>
            <div>
              <dt>Streak</dt>
              <dd>{player.streak}d</dd>
            </div>
          </dl>
        </section>

        <section className="panel dash-span-2" aria-labelledby="settings-title">
          <h2 id="settings-title" className="panel__title">
            Settings
          </h2>
          {isConfirmingReset ? (
            <div role="alert">
              <p>Reset your descent? Your XP, cleared sections and relics will be lost. Your name, bio and avatar stay.</p>
              <div className="button-row">
                <button
                  type="button"
                  className="btn btn--primary btn--small"
                  onClick={() => {
                    resetProgress()
                    setIsConfirmingReset(false)
                  }}
                >
                  Yes, reset everything
                </button>
                <button type="button" className="btn btn--ghost btn--small" onClick={() => setIsConfirmingReset(false)}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button type="button" className="btn btn--ghost btn--small" onClick={() => setIsConfirmingReset(true)}>
              Reset progress
            </button>
          )}
        </section>
      </div>
    </div>
  )
}

export default Dashboard
