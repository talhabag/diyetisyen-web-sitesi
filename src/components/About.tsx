import rabiaPhoto from '../assets/images/rabia-sena-aktas.png'

function About() {
  return (
    <section className="about-section" id="hakkimda">
      <div className="about-marquee" aria-hidden="true">
        <div className="about-marquee-track">
          <span>
            HAKKIMDA • SÜRDÜRÜLEBİLİR BESLENME • KİŞİYE ÖZEL YAKLAŞIM •
          </span>

          <span>
            HAKKIMDA • SÜRDÜRÜLEBİLİR BESLENME • KİŞİYE ÖZEL YAKLAŞIM •
          </span>
        </div>
      </div>

      <div className="about-container">
        <div className="about-image">
          <div className="about-image-frame">
            <img
              className="about-photo"
              src={rabiaPhoto}
              alt="Diyetisyen Rabia Sena Aktaş"
            />

            <div className="about-image-badge">
              <span>Dyt.</span>
              <strong>Rabia Sena Aktaş</strong>
            </div>
          </div>
        </div>

        <div className="about-content">
          <p className="section-label">
            <span />
            Hakkımda
          </p>

          <h2>
            Beslenme yolculuğunuzda
            <em> size özel bir yaklaşım</em>
          </h2>

          <p className="about-lead">
            Beslenmeyi geçici diyet listelerinden ibaret görmeden, kişinin
            yaşam biçimine ve ihtiyaçlarına uygun sürdürülebilir alışkanlıklar
            oluşturmayı hedefliyorum.
          </p>

          <p>
            Danışmanlık sürecinde her bireyin günlük yaşamını, hedeflerini ve
            beslenme alışkanlıklarını birlikte değerlendirerek kişiye özel bir
            yol haritası oluşturuyorum.
          </p>

          <div className="about-values">
            <span>Kişiye özel</span>
            <span>Sürdürülebilir</span>
            <span>Uygulanabilir</span>
          </div>

          <a className="about-button" href="#iletisim">
            <span>Benimle iletişime geç</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default About