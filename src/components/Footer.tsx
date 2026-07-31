import rabiaSenaLogo from '../assets/images/rabia-sena-logo.png'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          <a
            className="footer-brand"
            href="#anasayfa"
            aria-label="Ana sayfaya dön"
          >
            <img
              className="footer-logo"
              src={rabiaSenaLogo}
              alt=""
              aria-hidden="true"
            />

            <span className="footer-brand-text">
              <strong>Dyt. Rabia Sena Aktaş</strong>
              <span>Beslenme ve Diyet Danışmanlığı</span>
            </span>
          </a>

          <nav className="footer-navigation" aria-label="Alt menü">
            <a href="#hakkimda">Hakkımda</a>
            <a href="#hizmetler">Hizmetler</a>
            <a href="#surec">Süreç</a>
            <a href="#sss">S.S.S.</a>
            <a href="#iletisim">İletişim</a>
          </nav>

          <div className="footer-socials">
            <a
              href="https://www.instagram.com/dyt.rabiasenaaktas/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram hesabını aç"
            >
              Instagram
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="https://wa.me/905454476869"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp üzerinden iletişime geç"
            >
              WhatsApp
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Rabia Sena Aktaş. Tüm hakları saklıdır.</p>

          <a className="footer-top-link" href="#anasayfa">
            Yukarı dön
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer