function Contact() {
  return (
    <section className="contact-section" id="iletisim">
      <div className="contact-container">
        <div className="contact-content">
          <p className="section-label">İletişim</p>

          <h2>Beslenme yolculuğunuz için ilk adımı atın.</h2>

          <p>
            Danışmanlık süreci hakkında bilgi almak ve ön görüşme talebinde
            bulunmak için iletişime geçebilirsiniz.
          </p>
        </div>

        <div className="contact-card">
          <h3>Dyt. Rabia Sena Aktaş</h3>

          <div className="contact-item">
            <span>Telefon</span>
            <a href="tel:+905454476869">+90 545 447 68 69</a>
          </div>

          <div className="contact-item">
            <span>E-posta</span>
            <a href="mailto:dyt.rabiasenaaktas@gmail.com">dyt.rabiasenaaktas@gmail.com</a>
          </div>

          <div className="contact-item">
            <span>Instagram</span>
            <a
  href="https://www.instagram.com/dyt.rabiasenaaktas/"
  target="_blank"
  rel="noreferrer"
>
  @dyt.rabiasenaaktas
</a>
          </div>

          <a
            className="whatsapp-button"
            href="https://wa.me/905454476869"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp’tan iletişime geç
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact