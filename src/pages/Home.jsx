import { Link } from 'react-router-dom'
import BountyBoard from '../components/BountyBoard'
import HowItWorks from '../components/HowItWorks'
import LayerCard from '../components/LayerCard'
import Placeholder from '../components/Placeholder'
import { OPEN_LAYER_COUNT, getLayerCards, layers } from '../data/layers'
import './Home.css'

const previewCards = getLayerCards(layers.slice(0, 4))

function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <h1 id="hero-title">Start Your AI Adventure</h1>
          <p className="hero__subhead">Title</p>
          <Link to="/layers" className="btn btn--primary">
            Start Your Adventure
          </Link>
        </div>
      </section>

      <section id="how-it-works" className="section section--bg" aria-labelledby="how-title">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">The guild's guide</p>
            <h2 id="how-title">How Delve works</h2>
            <p>Subtitle</p>
          </div>
          <HowItWorks />
        </div>
      </section>

      <BountyBoard />

      <section className="section section--bg layers-preview" aria-labelledby="layers-preview-title">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">The descent</p>
            <h2 id="layers-preview-title">The layers</h2>
            <p className="layers-preview__counter">
              <span className="layers-preview__count">{OPEN_LAYER_COUNT}</span> layers open
            </p>
          </div>
          <div className="door-grid">
            {previewCards.map(({ layer, course }) => (
              <LayerCard key={course.slug} layer={layer} course={course} />
            ))}
          </div>
          <div className="layers-preview__more">
            <Link to="/layers" className="btn btn--secondary">
              View the full abyss
            </Link>
          </div>
        </div>
      </section>

      <section className="free-band" aria-labelledby="free-title">
        <div className="container free-band__inner">
          <div className="free-band__copy">
            <h2 id="free-title">100% free</h2>
            <p>No gold required. No paywalls. No credit card. Just the descent.</p>
          </div>
          <Placeholder label="PIXEL ART: treasure chest / relic" tone="ink" width="220px" height="160px" />
        </div>
      </section>

      <section className="section section--bg join" aria-labelledby="join-title">
        <div className="container join__inner">
          <Placeholder label="PIXEL ART: delver with lantern" width="180px" height="180px" />
          <h2 id="join-title">Ready to take the plunge?</h2>
          <p className="text-muted">Subtitle</p>
          <Link to="/dashboard" className="btn btn--primary">
            Join now
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
