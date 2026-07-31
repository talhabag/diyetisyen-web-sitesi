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
      <div className="process-container">
        <div className="process-heading">
          <p className="section-label">Danışmanlık Süreci</p>
          <h2>Süreç nasıl ilerliyor?</h2>
          <p>
            Beslenme danışmanlığı, kişinin ihtiyaçlarının değerlendirilmesiyle
            başlayan ve düzenli takiple devam eden bir süreçtir.
          </p>
        </div>

        <div className="process-grid">
          {processSteps.map((step) => (
            <article className="process-card" key={step.number}>
              <span className="process-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process