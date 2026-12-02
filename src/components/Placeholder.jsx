import './Placeholder.css'

// Dashed box marking where pixel art will go. `description` overrides the aria-label.
// tone: 'default' (filled) | 'ghost' (transparent) | 'ink' (dark lines, for light backgrounds)
// align: 'center' | 'corner' (label in the bottom-right, for background slots)
function Placeholder({
  label,
  description,
  width,
  height,
  as: Tag = 'div',
  tone = 'default',
  align = 'center',
  className = '',
}) {
  const style = { width, height, minHeight: height ? 0 : undefined }

  return (
    <Tag
      className={`placeholder placeholder--${tone} placeholder--${align} ${className}`}
      style={style}
      role="img"
      aria-label={description || label}
    >
      <span className="placeholder__label" aria-hidden="true">
        [{label}]
      </span>
    </Tag>
  )
}

export default Placeholder
