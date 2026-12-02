import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { showcaseSteps as steps } from '../data/showcase'
import Placeholder from './Placeholder'
import './HowItWorks.css'

const NEXT_KEYS = ['ArrowDown', 'ArrowRight']
const PREV_KEYS = ['ArrowUp', 'ArrowLeft']

// Game-tutorial walkthrough: a stepped descent path (tabs) plus a tutorial window (panel).
function HowItWorks() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])
  const step = steps[active]
  const last = steps.length - 1

  function goTo(index, moveFocus = false) {
    const next = Math.max(0, Math.min(last, index))
    setActive(next)
    if (moveFocus) tabRefs.current[next]?.focus()
  }

  function handleKeyDown(event, index) {
    let target = null
    if (NEXT_KEYS.includes(event.key)) target = index + 1
    else if (PREV_KEYS.includes(event.key)) target = index - 1
    else if (event.key === 'Home') target = 0
    else if (event.key === 'End') target = last
    if (target === null) return
    event.preventDefault()
    goTo(target, true)
  }

  return (
    <div className="how">
      <div className="how__path" role="tablist" aria-label="How Delve works" aria-orientation="vertical">
        {steps.map((s, i) => (
          <div key={s.id} className="how__item" style={{ '--i': i }} role="none">
            <button
              type="button"
              role="tab"
              id={`how-tab-${s.id}`}
              aria-selected={i === active}
              aria-controls="how-panel"
              tabIndex={i === active ? 0 : -1}
              className="how-step"
              ref={(el) => (tabRefs.current[i] = el)}
              onClick={() => goTo(i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
            >
              <span className="how-step__badge" aria-hidden="true">
                {i + 1}
              </span>
              <span className="how-step__text">
                <span className="how-step__title">
                  <span className="visually-hidden">Step {i + 1}: </span>
                  {s.title}
                </span>
                <span className="how-step__desc">{s.description}</span>
              </span>
              <Placeholder as="span" label={s.thumbLabel} tone="ghost" className="how-step__thumb" />
            </button>
          </div>
        ))}
      </div>

      <div className="how__side">
        <div className="how__window" role="tabpanel" id="how-panel" aria-labelledby={`how-tab-${step.id}`}>
          <div className="how__titlebar">
            <span>Tutorial</span>
            <span>
              Step {active + 1} / {steps.length}
            </span>
          </div>
          <div className="how__window-body">
            <Placeholder label={step.previewLabel} height="210px" />
            <h3 className="how__window-title">{step.title}</h3>
            <p className="how__window-text">{step.detail}</p>
            {step.cta && (
              <Link to={step.cta.to} className="how__cta">
                {step.cta.label} &gt;
              </Link>
            )}
            <div className="how__controls">
              <button
                type="button"
                className="btn btn--secondary btn--small"
                onClick={() => goTo(active - 1)}
                disabled={active === 0}
              >
                &lt; Prev
              </button>
              <span className="how__dots" aria-hidden="true">
                {steps.map((s, i) => (
                  <span key={s.id} className={`how__dot ${i === active ? 'is-active' : ''}`} />
                ))}
              </span>
              <button
                type="button"
                className="btn btn--primary btn--small"
                onClick={() => goTo(active + 1)}
                disabled={active === last}
              >
                Next &gt;
              </button>
            </div>
          </div>
        </div>

        <div className="how__guide">
          <Placeholder label="PIXEL ART: guide delver" width="96px" height="96px" className="how__guide-art" />
          <p className="how__bubble">{step.guideLine}</p>
        </div>
      </div>
    </div>
  )
}

export default HowItWorks
