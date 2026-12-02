import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import DeadEnd from '../components/DeadEnd'
import DifficultyMeter from '../components/DifficultyMeter'
import Placeholder from '../components/Placeholder'
import RopeProgress from '../components/RopeProgress'
import { usePlayer } from '../context/PlayerContext'
import { findBySlug } from '../data/layers'
import './CoursePage.css'

// Splits the course XP across sections; the last section takes the remainder.
function sectionXp(course, index) {
  const base = Math.floor(course.xpReward / course.sections.length)
  const isLast = index === course.sections.length - 1
  return isLast ? course.xpReward - base * (course.sections.length - 1) : base
}

function CoursePage({ layer, course }) {
  const { player, completeSection } = usePlayer()
  const [openId, setOpenId] = useState(course.sections[0]?.id ?? null)
  const done = player.courseProgress[course.slug]?.completedSections ?? []

  return (
    <>
      <section className="course-hero" aria-labelledby="course-title">
        <div className="container">
          <Link to="/layers" className="course-hero__back">
            &lt; Back to the abyss
          </Link>
          <div className="course-hero__inner">
            <div>
              <p className="eyebrow">
                Layer {layer.number} · {layer.name}
              </p>
              <h1 id="course-title">{course.title}</h1>
              <p className="course-hero__desc">{course.description}</p>
              <div className="course-hero__meta">
                <span className="course-hero__danger">
                  <span>Difficulty</span>
                  <DifficultyMeter value={layer.difficulty} />
                </span>
                <span className="tag tag--solid">+{course.xpReward} XP</span>
                <span className="tag">{course.sections.length} sections</span>
              </div>
              <a href="#sections" className="btn btn--primary">
                Start descent
              </a>
            </div>
            <Placeholder label={`PIXEL ART: course hero, ${course.title}`} height="280px" />
          </div>
        </div>
      </section>

      <section id="sections" className="section section--bg" aria-labelledby="sections-title">
        <div className="container">
          <h2 id="sections-title">Sections</h2>
          <div className="course-sections">
            <RopeProgress done={done.length} total={course.sections.length} />
            <ol className="scroll-list">
              {course.sections.map((section, index) => {
                const isOpen = openId === section.id
                const isDone = done.includes(section.id)
                const xp = sectionXp(course, index)
                const panelId = `${course.slug}-${section.id}-panel`
                const toggleId = `${course.slug}-${section.id}-toggle`
                return (
                  <li key={section.id} className={`scroll ${isDone ? 'scroll--done' : ''}`}>
                    <h3 className="scroll__heading">
                      <button
                        type="button"
                        id={toggleId}
                        className="scroll__toggle"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : section.id)}
                      >
                        <span className="scroll__check" aria-hidden="true" />
                        <span className="scroll__title">
                          {section.title}
                          {isDone && <span className="visually-hidden"> (cleared)</span>}
                        </span>
                        <span className="scroll__chevron" aria-hidden="true">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                    </h3>
                    <div id={panelId} role="region" aria-labelledby={toggleId} className="scroll__panel" hidden={!isOpen}>
                      <Placeholder label={section.artLabel} height="160px" />
                      <p>{section.body}</p>
                      <button
                        type="button"
                        className="btn btn--primary btn--small"
                        disabled={isDone}
                        onClick={() => completeSection(course.slug, section.id, xp)}
                      >
                        {isDone ? 'Cleared' : `Mark complete (+${xp} XP)`}
                      </button>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="examples-title">
        <div className="container">
          <h2 id="examples-title">Examples</h2>
          <div className="example-grid">
            {course.examples.map((example, index) => (
              <article key={index} className="panel example-card">
                <Placeholder label={example.imageLabel} height="150px" />
                <h3>{example.title}</h3>
                <p className="text-muted">{example.description}</p>
                {example.code && (
                  <pre className="code-block">
                    <code>{example.code}</code>
                  </pre>
                )}
              </article>
            ))}
          </div>
          <div className="course-footer">
            <Link to="/layers" className="btn btn--secondary">
              &lt; Back to the abyss
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

// Keyed by slug so section state resets when moving between courses.
function CourseRoute() {
  const { slug } = useParams()
  const found = findBySlug(slug)

  if (!found?.course) {
    return (
      <DeadEnd
        artLabel="PIXEL ART: chained door of a sealed layer"
        eyebrow={found ? `Layer ${found.layer.number} · ${found.layer.name}` : 'Uncharted'}
        title="This layer is sealed"
        message="No delver has explored this layer yet."
        actionLabel="Back to the abyss"
        actionTo="/layers"
      />
    )
  }

  return <CoursePage key={slug} layer={found.layer} course={found.course} />
}

export default CourseRoute
