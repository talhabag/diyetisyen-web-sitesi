import rabiaPhoto from '../assets/images/rabia-sena-aktas.png'

function About() {
  return (
    <section className="about-section" id="hakkimda">
      <div className="about-container">
        <div className="about-image">
  <img
    className="about-photo"
    src={rabiaPhoto}
    alt="Diyetisyen Rabia Sena Aktaş"
  />
</div>

        <div className="about-content">
          <p className="section-label">Hakkımda</p>

          <h2>Dyt. Rabia Sena Aktaş</h2>

          <p>
            Beslenmeyi geçici diyet listelerinden ibaret görmeden, kişinin
            yaşam biçimine ve ihtiyaçlarına uygun sürdürülebilir alışkanlıklar
            oluşturmayı hedefliyorum.
          </p>

          <p>
            Danışmanlık sürecinde her bireyin günlük yaşamını, hedeflerini ve
            beslenme alışkanlıklarını birlikte değerlendirerek kişiye özel bir
            yol haritası oluşturuyorum.
          </p>

          <a className="about-button" href="#iletisim">
            Benimle iletişime geç
          </a>
        </div>
      </div>
    </section>
  )
}

export default About