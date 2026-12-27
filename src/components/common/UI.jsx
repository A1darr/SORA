import { forwardRef, useEffect } from 'react'
import { X } from 'lucide-react'
export function Button({ text, children, variant = 'primary', isDisabled, ...props }) {
  return (
    <button type="button" className={'btn ' + variant} disabled={isDisabled} {...props}>
      {children ?? text}
    </button>
  )
}
export const Input = forwardRef(function Input({ label, error, ...props }, ref) {
  return (
    <label className="field">
      {label}
      <input ref={ref} {...props} />
      <ErrorMessage message={error} />
    </label>
  )
})
export function Select({ label, options, error, ...props }) {
  return (
    <label className="field">
      {label}
      <select {...props}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option || 'Выберите'}
          </option>
        ))}
      </select>
      <ErrorMessage message={error} />
    </label>
  )
}
export function Card({ title, size = '', children }) {
  return (
    <section className={'card ' + size}>
      {title && <h3>{title}</h3>}
      {children}
    </section>
  )
}
export function Loader() {
  return <p role="status">Загрузка...</p>
}
export function ErrorMessage({ message }) {
  return message ? <small role="alert">{message}</small> : null
}
export function EmptyState({ message, children }) {
  return (
    <div className="empty">
      <h3>{message}</h3>
      {children}
    </div>
  )
}
export function Status({ query, children }) {
  if (query.loading) return <Loader />
  if (query.error)
    return (
      <div>
        <ErrorMessage message={query.error} />
        <Button onClick={query.refetch}>Повторить запрос</Button>
      </div>
    )
  return children(query.data)
}
export function Modal({ isOpen, title, onClose, children }) {
  useEffect(() => {
    if (!isOpen) return
    function close(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [isOpen, onClose])
  if (!isOpen) return null
  return (
    <div
      className="veil"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <section role="dialog" aria-label={title} className="card popup">
        <button autoFocus className="right" aria-label="Закрыть" onClick={onClose}>
          <X />
        </button>
        <h2>{title}</h2>
        {children}
      </section>
    </div>
  )
}
export function Counter({ value, onChange, min = 1 }) {
  return (
    <div className="row counter">
      <button disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      {value}
      <button onClick={() => onChange(value + 1)}>+</button>
    </div>
  )
}
export function Container({ children }) {
  return <div className="wrap">{children}</div>
}
export function SectionHeader({ title, subtitle, align = 'left' }) {
  return (
    <div style={{ textAlign: align }}>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}
export function Layout({ header, sidebar, children, footer }) {
  return (
    <>
      {header}
      {sidebar}
      <main>{children}</main>
      {footer}
    </>
  )
}
