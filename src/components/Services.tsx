const services = [
  {
    number: '01',
    title: 'Kilo Yönetimi',
    description:
      'Sağlıklı ve sürdürülebilir alışkanlıklar oluşturmaya yönelik kişiye özel beslenme danışmanlığı.',
  },
  {
    number: '02',
    title: 'Online Beslenme Danışmanlığı',
    description:
      'Bulunduğunuz yerden düzenli görüşmelerle ilerleyebileceğiniz kişiye özel takip süreci.',
  },
  {
    number: '03',
    title: 'Sağlıklı Beslenme',
    description:
      'Günlük yaşamınıza uygun, dengeli ve uygulanabilir bir beslenme düzeni oluşturma desteği.',
  },
]

function Services() {
  return (
    <section className="services-section" id="hizmetler">
      <div className="services-background-text" aria-hidden="true">
        HİZMETLER
      </div>

      <div className="services-container">
        <div className="services-heading">
          <p className="section-label">
            <span />
            Hizmetler
          </p>

          <h2>
            Size uygun beslenme sürecini
            <em> birlikte oluşturalım.</em>
          </h2>

          <p>
            Her danışanın ihtiyaçları ve yaşam biçimi farklıdır. Süreç, kişiye
            özel değerlendirme ve düzenli takip ile planlanır.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <a
  className="service-card"
  href="#iletisim"
  key={service.title}
  aria-label={`${service.title} hakkında iletişime geç`}
>
  <div className="service-card-top">
    <span className="service-number">{service.number}</span>

    <span className="service-arrow" aria-hidden="true">
      ↗
    </span>
  </div>

  <div className="service-card-content">
    <h3>{service.title}</h3>
    <p>{service.description}</p>
  </div>
</a>
          ))}
        </div>
      </div>

      <div className="services-marquee" aria-hidden="true">
        <div className="services-marquee-track">
          <span>
            KİŞİYE ÖZEL BESLENME • DÜZENLİ TAKİP • SÜRDÜRÜLEBİLİR YAKLAŞIM •
          </span>
          <span>
            KİŞİYE ÖZEL BESLENME • DÜZENLİ TAKİP • SÜRDÜRÜLEBİLİR YAKLAŞIM •
          </span>
        </div>
      </div>
    </section>
  )
}

export default Services