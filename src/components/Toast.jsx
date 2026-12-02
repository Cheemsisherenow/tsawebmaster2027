import { useEffect } from 'react'
import './Toast.css'

function Toast({ title, message, tone = 'relic', onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 3500)
    return () => clearTimeout(timer)
  }, [onDismiss])

  return (
    <div className={`toast toast--${tone}`} role="status">
      <div>
        <strong className="toast__title">{title}</strong>
        <p className="toast__message">{message}</p>
      </div>
      <button type="button" className="toast__close" onClick={onDismiss} aria-label="Dismiss">
        ×
      </button>
    </div>
  )
}

export default Toast
