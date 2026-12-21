import { useState } from 'react'
import Icon from '../ui/Icon.jsx'

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <a
        className="wordmark"
        href="#accueil"
        aria-label="Maison & Matière, accueil"
      >
        <span className="wordmark-icon" aria-hidden="true">
          M<span>.</span>
        </span>
        <span className="wordmark-copy">
          MAISON MULLER
          <small>IMMOBILIER · INTÉRIEURS</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <Icon name={menuOpen ? 'close' : 'menu'} />
      </button>

      <nav
        className={menuOpen ? 'main-nav is-open' : 'main-nav'}
        aria-label="Navigation principale"
      >
        <a href="#biens" onClick={closeMenu}>Nos biens</a>
        <a href="#interieurs" onClick={closeMenu}>Nos intérieurs</a>
        <a href="#approche" onClick={closeMenu}>Notre approche</a>
        <a className="nav-contact" href="#contact" onClick={closeMenu}>
          Parlons de votre projet <Icon name="arrow" size={16} />
        </a>
      </nav>
    </header>
  )
}

export default SiteHeader
