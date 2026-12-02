import DifficultyMeter from '../components/DifficultyMeter'
import LayerCard from '../components/LayerCard'
import Placeholder from '../components/Placeholder'
import { layers } from '../data/layers'
import './Layers.css'

function AbyssLayer({ layer }) {
  const openCount = layer.courses.length
  const titleId = `layer-${layer.number}-name`

  return (
    <li
      id={layer.slug}
      className={`abyss-layer ${layer.number % 2 === 0 ? 'abyss-layer--bg' : 'abyss-layer--dark'} ${
        openCount ? '' : 'abyss-layer--sealed'
      }`}
      style={{ '--depth': layer.number }}
      aria-labelledby={titleId}
    >
      <div className="container abyss-layer__inner">
        <header className="abyss-layer__header">
          <span className="abyss-layer__knot" aria-hidden="true" />
          <p className="eyebrow">
            Layer {layer.number} · {layer.depth}
          </p>
          <h2 id={titleId}>{layer.name}</h2>
          <div className="abyss-layer__danger">
            <span>Difficulty</span>
            <DifficultyMeter value={layer.difficulty} />
          </div>
          {openCount > 0 && (
            <p className="abyss-layer__status">
              {openCount} course{openCount > 1 ? 's' : ''} open
            </p>
          )}
        </header>
        {openCount > 0 ? (
          <div className="abyss-layer__cards">
            {layer.courses.map((course) => (
              <LayerCard key={course.slug} layer={layer} course={course} />
            ))}
          </div>
        ) : (
          <p className="abyss-layer__soon">Coming soon</p>
        )}
      </div>
    </li>
  )
}

function Layers() {
  return (
    <>
      <section className="abyss-hero" aria-labelledby="abyss-title">
        <Placeholder
          label="PIXEL ART: cross-section of the abyss"
          tone="ghost"
          align="corner"
          className="abyss-hero__bg"
        />
        <div className="container abyss-hero__inner">
          <p className="eyebrow">From the surface down</p>
          <h1 id="abyss-title">The abyss</h1>
          <p className="abyss-hero__sub">Seven layers deep. Each one harder than the last.</p>
        </div>
      </section>

      <ol className="abyss" aria-label="Layers of the abyss, shallowest first">
        {layers.map((layer) => (
          <AbyssLayer key={layer.slug} layer={layer} />
        ))}
      </ol>
    </>
  )
}

export default Layers
