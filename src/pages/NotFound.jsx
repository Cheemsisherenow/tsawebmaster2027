import DeadEnd from '../components/DeadEnd'

function NotFound() {
  return (
    <DeadEnd
      artLabel="PIXEL ART: delver falling into darkness"
      eyebrow="404"
      title="You fell too deep."
      message="This layer doesn't exist."
      actionLabel="Climb back up"
      actionTo="/"
    />
  )
}

export default NotFound
