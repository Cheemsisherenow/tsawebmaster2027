import { layers } from '../data/layers'
import './DepthGauge.css'

// Vertical abyss gauge: surface at the top, layer 7 at the bottom.
function DepthGauge({ deepest }) {
  const deepestLayer = layers.find((layer) => layer.number === deepest)
  const summary = deepestLayer
    ? `Layer ${deepestLayer.number} · ${deepestLayer.name}`
    : 'Still at the surface'

  return (
    <div className="depth-gauge">
      <ol className="depth-gauge__shaft" aria-hidden="true">
        <li className={`depth-gauge__row is-reached ${deepest < 0 ? 'is-current' : ''}`}>
          <span className="depth-gauge__seg" />
          <span className="depth-gauge__name">Surface</span>
        </li>
        {layers.map((layer) => (
          <li
            key={layer.slug}
            className={`depth-gauge__row ${layer.number <= deepest ? 'is-reached' : ''} ${
              layer.number === deepest ? 'is-current' : ''
            }`}
          >
            <span className="depth-gauge__seg" />
            <span className="depth-gauge__name">L{layer.number}</span>
          </li>
        ))}
      </ol>
      <div className="depth-gauge__summary">
        <p className="eyebrow">Deepest layer cleared</p>
        <p className="depth-gauge__value">{summary}</p>
        <p className="text-muted">Clear every section of a layer's course to descend further.</p>
      </div>
    </div>
  )
}

export default DepthGauge
