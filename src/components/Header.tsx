import { useState } from 'react'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="header-container">
        <a className="logo" href="#anasayfa" onClick={closeMenu}>
          <span className="logo-title">Dyt. Rabia Sena Aktaş</span>
          <span className="logo-subtitle">
            Beslenme ve Diyet Danışmanlığı
          </span>
        </a>

        <nav
          className={`navigation ${menuOpen ? 'navigation-open' : ''}`}
          aria-label="Ana menü"
        >
          <a href="#anasayfa" onClick={closeMenu}>
            Ana Sayfa
          </a>
          <a href="#hakkimda" onClick={closeMenu}>
            Hakkımda
          </a>
          <a href="#hizmetler" onClick={closeMenu}>
            Hizmetler
          </a>
          <a href="#surec" onClick={closeMenu}>
            Süreç
          </a>
          <a href="#sss" onClick={closeMenu}>
            S.S.S.
          </a>
          <a href="#iletisim" onClick={closeMenu}>
            İletişim
          </a>
        </nav>

        <a className="appointment-button" href="#iletisim">
          İletişime Geç
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Menüyü aç veya kapat"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

export default Header