function Location() {
  const address =
    '8 Kasım Mah. Kazım Şen Sok. No:14/A, 39750 Lüleburgaz / Kırklareli'

  const directionsUrl =
    'https://maps.app.goo.gl/AxELAAjy2cBfNBgf8?g_st=ic'

  return (
    <section className="location-section" id="konum">
      <div className="location-container">
        <div className="location-content">
          <p className="section-label">
            <span />
            Konum
          </p>

          <h2>
            Kliniğimizi
            <em> kolayca bulun.</em>
          </h2>

          <p className="location-address">{address}</p>

          <a
            className="location-directions"
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
          >
            Google Haritalar’da yol tarifi al
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="location-map">
          <iframe
            title="Dyt. Rabia Sena Aktaş klinik konumu"
            src="https://maps.google.com/maps?cid=4306920765423687831&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}

export default Location