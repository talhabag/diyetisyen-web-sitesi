const services = [
  {
    title: 'Kilo Yönetimi',
    description:
      'Sağlıklı ve sürdürülebilir alışkanlıklar oluşturmaya yönelik kişiye özel beslenme danışmanlığı.',
  },
  {
    title: 'Online Beslenme Danışmanlığı',
    description:
      'Bulunduğunuz yerden düzenli görüşmelerle ilerleyebileceğiniz kişiye özel takip süreci.',
  },
  {
    title: 'Sağlıklı Beslenme',
    description:
      'Günlük yaşamınıza uygun, dengeli ve uygulanabilir bir beslenme düzeni oluşturma desteği.',
  },
]

function Services() {
  return (
    <section className="services-section" id="hizmetler">
      <div className="services-container">
        <div className="services-heading">
          <p className="section-label">Hizmetler</p>
          <h2>Size uygun beslenme sürecini birlikte oluşturalım.</h2>
          <p>
            Her danışanın ihtiyaçları ve yaşam biçimi farklıdır. Süreç, kişiye
            özel değerlendirme ve düzenli takip ile planlanır.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services