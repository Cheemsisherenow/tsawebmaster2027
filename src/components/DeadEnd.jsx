import { Link } from 'react-router-dom'
import Placeholder from './Placeholder'
import './DeadEnd.css'

// Full-page message for the 404 and sealed-layer pages.
function DeadEnd({ artLabel, eyebrow, title, message, actionLabel, actionTo }) {
  return (
    <section className="dead-end">
      <div className="container dead-end__inner">
        <Placeholder label={artLabel} width="240px" height="180px" />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        <p className="dead-end__message">{message}</p>
        <Link to={actionTo} className="btn btn--primary">
          {actionLabel}
        </Link>
      </div>
    </section>
  )
}

export default DeadEnd
