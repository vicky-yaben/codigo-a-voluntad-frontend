import { useEffect, useId, useRef, useState } from 'react'
import { ArrowUpRight, LogIn, Sparkles, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router'
import { navigationItems } from './navigation'
import './Sidebar.css'

export default function Sidebar({
  role = 'guest',
  items = navigationItems,
  brand,
}) {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)
  const dialogId = useId()
  const titleId = useId()
  const visibleItems = items.filter(item => !item.roles || item.roles.includes(role))

  useEffect(() => {
    if (!open) return
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  function closeSidebar() {
    dialogRef.current.close()
  }

  return (
    <>
      <button
        ref={triggerRef}
        className={`sidebar-toggle${open ? ' is-open' : ''}`}
        type="button"
        aria-label="Abrir menú de navegación"
        aria-expanded={open}
        aria-controls={dialogId}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <span /><span /><span />
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="sidebar-dialog"
        aria-labelledby={titleId}
        onClose={() => {
          setOpen(false)
          triggerRef.current?.focus()
        }}
        onClick={event => {
          if (event.target === event.currentTarget) closeSidebar()
        }}
      >
        <div
          className="sidebar-panel"
          onClick={event => {
            if (event.target.closest('a')) closeSidebar()
          }}
        >
          <div className="sidebar-panel__header">
            {brand}
            <button
              className="sidebar-close"
              type="button"
              aria-label="Cerrar menu de navegación"
              onClick={closeSidebar}
              autoFocus
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <div className="sidebar-panel__intro">
            <span className="sidebar-panel__eyebrow">Tecnologia con propósito</span>
            <h2 id={titleId}>Conecta con una causa.</h2>
            <p>Tu proximo aporte puede cambiar una realidad.</p>
          </div>

          <nav className="sidebar-nav" aria-label="Navegación principal">
            <ul>
              {visibleItems.map(({ id, label, to, type, icon: Icon }) => {
                const content = (
                  <>
                    {Icon && <Icon size={21} aria-hidden="true" />}

                    <span>{label}</span>

                    <ArrowUpRight
                      className="sidebar-nav__arrow"
                      size={16}
                      aria-hidden="true"
                    />
                  </>
                )

                return (
                  <li key={id}>
                    {type === 'section' ? (
                      <Link className="sidebar-link" to={to}>
                        {content}
                      </Link>
                    ) : (
                      <NavLink
                        to={to}
                        className={({ isActive }) =>
                          isActive
                            ? 'sidebar-link is-active'
                            : 'sidebar-link'
                        }
                      >
                        {content}
                      </NavLink>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="sidebar-panel__footer">
            <p><Sparkles size={18} aria-hidden="true" />Hacemos comunidad, un proyecto a la vez.</p>
            {role === 'guest' && pathname === '/' && (
              <Link to="/login" className="sidebar-login">
                <LogIn size={19} aria-hidden="true" /> Iniciar sesión
              </Link>
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}
