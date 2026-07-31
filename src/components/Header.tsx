import { useEffect, useState } from 'react'
import rabiaSenaLogo from '../assets/images/rabia-sena-logo.png'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(true)

  useEffect(() => {
    let previousScrollPosition = window.scrollY

    function handleScroll() {
      const currentScrollPosition = window.scrollY
      const scrollDifference =
        currentScrollPosition - previousScrollPosition

      // Sayfanın en üstündeyken menü her zaman görünür.
      if (currentScrollPosition < 80) {
        setHeaderVisible(true)
      }

      // Mobil menü açıksa header gizlenmez.
      else if (menuOpen) {
        setHeaderVisible(true)
      }

      // Kullanıcı aşağı doğru belirgin şekilde kaydırıyorsa gizle.
      else if (scrollDifference > 6) {
        setHeaderVisible(false)
      }

      // Kullanıcı yukarı doğru belirgin şekilde kaydırıyorsa göster.
      else if (scrollDifference < -6) {
        setHeaderVisible(true)
      }

      previousScrollPosition = currentScrollPosition
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  function toggleMenu() {
    setMenuOpen((currentState) => !currentState)
    setHeaderVisible(true)
  }

  return (
    <header
      className={`site-header ${
        headerVisible ? '' : 'site-header-hidden'
      }`}
    >
      <div className="header-container">
        <a className="logo" href="#anasayfa" onClick={closeMenu}>
  <img
    className="logo-image"
    src={rabiaSenaLogo}
    alt="Rabia Sena Aktaş arı ve lotus logosu"
  />

  <span className="logo-text">
    <span className="logo-title">Dyt. Rabia Sena Aktaş</span>

    <span className="logo-subtitle">
      Beslenme ve Diyet Danışmanlığı
    </span>
  </span>
</a>

        <nav
          className={`navigation ${
            menuOpen ? 'navigation-open' : ''
          }`}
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
          onClick={toggleMenu}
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