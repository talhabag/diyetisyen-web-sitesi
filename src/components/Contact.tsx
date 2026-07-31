function Contact() {
  return (
    <section className="contact-section" id="iletisim">
      <div className="contact-background-text" aria-hidden="true">
        İLETİŞİM
      </div>

      <div className="contact-container">
        <div className="contact-heading">
          <p className="section-label">
            <span />
            İletişim
          </p>

          <h2>
            Beslenme yolculuğunuz için
            <em> ilk adımı birlikte atalım.</em>
          </h2>

          <p>
            Danışmanlık süreci hakkında bilgi almak ve görüşme talebinde
            bulunmak için size uygun iletişim kanalını kullanabilirsiniz.
          </p>
        </div>

        <div className="contact-panel">
          <div className="contact-panel-header">
            <div>
              <span>Diyetisyen</span>
              <h3>Rabia Sena Aktaş</h3>
            </div>

            <span className="contact-status">
              <span aria-hidden="true" />
              İletişime açık
            </span>
          </div>

          <div className="contact-list">
            <a
              className="contact-row"
              href="tel:+905454476869"
              aria-label="Rabia Sena Aktaş'ı telefonla ara"
            >
              <span className="contact-number">01</span>

              <span className="contact-row-content">
                <span>Telefon</span>
                <strong>+90 545 447 68 69</strong>
              </span>

              <span className="contact-arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <a
              className="contact-row"
              href="mailto:dyt.rabiasenaaktas@gmail.com"
              aria-label="Rabia Sena Aktaş'a e-posta gönder"
            >
              <span className="contact-number">02</span>

              <span className="contact-row-content">
                <span>E-posta</span>
                <strong>dyt.rabiasenaaktas@gmail.com</strong>
              </span>

              <span className="contact-arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <a
              className="contact-row"
              href="https://www.instagram.com/dyt.rabiasenaaktas/"
              target="_blank"
              rel="noreferrer"
              aria-label="Rabia Sena Aktaş'ın Instagram hesabını aç"
            >
              <span className="contact-number">03</span>

              <span className="contact-row-content">
                <span>Instagram</span>
                <strong>@dyt.rabiasenaaktas</strong>
              </span>

              <span className="contact-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>

          <div className="contact-whatsapp">
  <div>
    <span>Hızlı iletişim</span>
    <p>
      Danışmanlık hakkında bilgi almak için WhatsApp veya Instagram üzerinden
      iletişime geçebilirsiniz.
    </p>
  </div>

  <div className="contact-social-buttons">
    <a
      className="contact-whatsapp-button"
      href="https://wa.me/905454476869"
      target="_blank"
      rel="noreferrer"
    >
      WhatsApp’tan iletişime geç
      <span aria-hidden="true">→</span>
    </a>

    <a
      className="contact-instagram-button"
      href="https://www.instagram.com/dyt.rabiasenaaktas/"
      target="_blank"
      rel="noreferrer"
      aria-label="Rabia Sena Aktaş'ın Instagram hesabını aç"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.8"
        />

        <circle
          cx="12"
          cy="12"
          r="4"
          stroke="currentColor"
          strokeWidth="1.8"
        />

        <circle cx="17.4" cy="6.7" r="1.1" fill="currentColor" />
      </svg>

      <span>Instagram</span>
    </a>
  </div>
</div>
        </div>
      </div>
    </section>
  )
}

export default Contact