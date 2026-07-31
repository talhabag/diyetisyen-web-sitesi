const processSteps = [
  {
    number: '01',
    title: 'İlk İletişim',
    description:
      'Danışmanlık süreci hakkında bilgi almak ve görüşme talebi oluşturmak için iletişime geçilir.',
  },
  {
    number: '02',
    title: 'Değerlendirme',
    description:
      'Beslenme alışkanlıkları, günlük yaşam, ihtiyaçlar ve hedefler birlikte değerlendirilir.',
  },
  {
    number: '03',
    title: 'Kişiye Özel Planlama',
    description:
      'Elde edilen bilgiler doğrultusunda uygulanabilir ve sürdürülebilir bir yol haritası oluşturulur.',
  },
  {
    number: '04',
    title: 'Düzenli Takip',
    description:
      'Süreç düzenli görüşmelerle takip edilir ve ihtiyaçlara göre gerekli güncellemeler yapılır.',
  },
]

function Process() {
  return (
    <section className="process-section" id="surec">
      <div className="process-background-text" aria-hidden="true">
        SÜREÇ
      </div>

      <div className="process-container">
        <div className="process-heading">
          <p className="section-label">
            <span />
            Danışmanlık Süreci
          </p>

          <h2>
            Beslenme yolculuğu
            <em> adım adım ilerler.</em>
          </h2>

          <p>
            Beslenme danışmanlığı, kişinin ihtiyaçlarının değerlendirilmesiyle
            başlayan ve düzenli takiple devam eden kişiye özel bir süreçtir.
          </p>
        </div>

        <div className="process-list">
          {processSteps.map((step) => (
            <article className="process-card" key={step.number}>
              <div className="process-card-number">
                <span>{step.number}</span>
              </div>

              <div className="process-card-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <div className="process-card-line" aria-hidden="true" />
            </article>
          ))}
        </div>

        <div className="process-contact">
          <p>Süreciniz hakkında bilgi almak için iletişime geçebilirsiniz.</p>

          <a href="#iletisim">
            Görüşme talebi oluştur
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Process