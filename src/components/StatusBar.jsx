import { useCallback, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme.jsx'
import { LABELS, bracketed } from '../constants/symbols'

const routeLinks = [
  { path: '/workflow', label: 'workflow' },
  { path: '/projects', label: 'projects' },
  { path: '/projects/omalo', label: 'omalo' },
  { path: '/about', label: 'about' },
  { path: '/contact', label: 'contact' },
]

const StatusBar = () => {
  const location = useLocation()
  const { theme, cycleTheme } = useTheme()
  const navRef = useRef(null)
  const scrollRef = useRef(null)

  const pathname = location.pathname.replace(/\/+$/, '') || '/'
  const isOmaloSection = pathname === '/projects/omalo' || pathname === '/projects/s3-amoled'
  const isProjectsSubpage = pathname === '/projects/glasswork' || pathname === '/projects/spawn-park'

  const updateOverflowHints = useCallback(() => {
    const nav = navRef.current
    const scroller = scrollRef.current
    if (!nav || !scroller) return
    const overflowLeft = scroller.scrollLeft > 2
    const overflowRight = scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 2
    nav.dataset.overflowLeft = overflowLeft ? 'true' : 'false'
    nav.dataset.overflowRight = overflowRight ? 'true' : 'false'
  }, [])

  const revealActiveLink = useCallback(() => {
    const scroller = scrollRef.current
    if (!scroller) return
    const active = scroller.querySelector('.tui-header-link-active')
    if (active instanceof HTMLElement && scroller.scrollWidth > scroller.clientWidth + 1) {
      const targetLeft = active.offsetLeft - (scroller.clientWidth - active.offsetWidth) / 2
      scroller.scrollLeft = Math.max(0, Math.min(targetLeft, scroller.scrollWidth - scroller.clientWidth))
    }
    updateOverflowHints()
  }, [updateOverflowHints])

  useEffect(() => {
    const scroller = scrollRef.current
    if (!scroller) return undefined

    revealActiveLink()

    const onScroll = () => updateOverflowHints()
    scroller.addEventListener('scroll', onScroll, { passive: true })

    let resizeObserver = null
    if (typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(revealActiveLink)
      resizeObserver.observe(scroller)
      Array.from(scroller.children).forEach((child) => resizeObserver.observe(child))
    }

    let cancelled = false
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) revealActiveLink()
      })
    }

    return () => {
      cancelled = true
      scroller.removeEventListener('scroll', onScroll)
      resizeObserver?.disconnect()
    }
  }, [pathname, revealActiveLink, updateOverflowHints])

  const getThemeIcon = () => {
    switch (theme) {
      case 'light':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <title>Light theme - cycle to amber</title>
            <path d="M12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6C15.3137 6 18 8.68629 18 12C18 15.3137 15.3137 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16ZM11 1H13V4H11V1ZM11 20H13V23H11V20ZM3.51472 4.92893L4.92893 3.51472L7.05025 5.63604L5.63604 7.05025L3.51472 4.92893ZM16.9497 18.364L18.364 16.9497L20.4853 19.0711L19.0711 20.4853L16.9497 18.364ZM19.0711 3.51472L20.4853 4.92893L18.364 7.05025L16.9497 5.63604L19.0711 3.51472ZM5.63604 16.9497L7.05025 18.364L4.92893 20.4853L3.51472 19.0711L5.63604 16.9497ZM23 11V13H20V11H23ZM4 11V13H1V11H4Z" />
          </svg>
        )
      case 'amber':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <title>Amber theme - cycle to dark</title>
            <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2M21 10.5C21 11.6 20.1 12.5 19 12.5C17.9 12.5 17 11.6 17 10.5C17 9.4 17.9 8.5 19 8.5C20.1 8.5 21 9.4 21 10.5M5 10.5C5 11.6 4.1 12.5 3 12.5C1.9 12.5 1 11.6 1 10.5C1 9.4 1.9 8.5 3 8.5C4.1 8.5 5 9.4 5 10.5M12 8C15.31 8 18 10.69 18 14S15.31 20 12 20S6 17.31 6 14S8.69 8 12 8M7.76 15.64L6.34 17.05L4.24 14.95L5.66 13.54L7.76 15.64M16.24 15.64L18.34 13.54L19.76 14.95L17.66 17.05L16.24 15.64M12 16C13.1 16 14 15.1 14 14S13.1 12 12 12S10 12.9 10 14S10.9 16 12 16Z" />
          </svg>
        )
      default:
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <title>Dark theme - cycle to light</title>
            <path d="M10 7C10 10.866 13.134 14 17 14C18.9584 14 20.729 13.1957 21.9995 11.8995C22 11.933 22 11.9665 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C12.0335 2 12.067 2 12.1005 2.0005C10.8043 3.27099 10 5.04157 10 7ZM4 12C4 16.4183 7.58172 20 12 20C15.0583 20 17.7158 18.2839 19.062 15.7621C18.3945 15.9187 17.7035 16 17 16C12.0294 16 8 11.9706 8 7C8 6.29648 8.08133 5.60547 8.2379 4.938C5.71611 6.28423 4 8.9417 4 12Z" />
          </svg>
        )
    }
  }

  const getNextThemeLabel = () => {
    switch (theme) {
      case 'dark': return 'light'
      case 'light': return 'amber'
      case 'amber': return 'dark'
      default: return 'light'
    }
  }

  return (
    <nav
      className="tui-site-chrome border-b border-line"
      role="navigation"
      aria-label="Site header and theme controls"
    >
      <div className="tui-header-inner">
        <Link
          to="/"
          className="tui-brand-link"
          aria-label="Go to homepage"
          aria-current={pathname === '/' ? 'page' : undefined}
          title="Return to homepage"
        >
          {bracketed(LABELS.SITE_INITIALS)}
        </Link>

        <div className="tui-header-nav" ref={navRef}>
          <div className="tui-header-nav-scroll" ref={scrollRef}>
            {routeLinks.map((item) => {
              const isCurrentPage = pathname === item.path
              const isActive =
                isCurrentPage ||
                (item.path === '/projects/omalo' && isOmaloSection) ||
                (item.path === '/projects' && isProjectsSubpage)

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`tui-header-link${isActive ? ' tui-header-link-active' : ''}`}
                  aria-current={isCurrentPage ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={cycleTheme}
          className="tui-theme-toggle"
          aria-label={`Switch to ${getNextThemeLabel()} theme`}
          title={`Switch to ${getNextThemeLabel()} theme`}
        >
          <span className="w-4 h-4 block" aria-hidden="true">
            {getThemeIcon()}
          </span>
        </button>
      </div>
    </nav>
  )
}

export default StatusBar
