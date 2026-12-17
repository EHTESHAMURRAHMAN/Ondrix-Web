import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import './Navbar.css'

const links = [
  { label: 'Features', href: '#features' },
  { label: 'Networks', href: '#networks' },
  { label: 'Security', href: '#security' },
  { label: 'dApps', href: '#dapps' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#FBFCFB' : '#050908')
    try {
      localStorage.setItem('ondrix-theme', theme)
    } catch {
      return
    }
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" aria-label="Ondrix home">
          <img src="/logo-mark.png" alt="" width="34" height="34" />
          <span>Ondri<b>x</b></span>
        </a>

        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#download" className="btn btn-primary nav-mobile-cta" onClick={() => setOpen(false)}>
            Get the app
          </a>
        </nav>

        <button
          type="button"
          className="theme-toggle"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
        </button>

        <a href="#download" className="btn btn-primary nav-cta">
          Get the app
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
