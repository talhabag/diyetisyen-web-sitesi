const faqItems = [
  {
    question: 'Görüşmeler online mı, yüz yüze mi?',
    answer:
      'Danışmanlık hizmeti online veya yüz yüze olarak planlanabilir. Uygun görüşme şekli iletişim sırasında netleştirilir.',
  },
  {
    question: 'İlk görüşme nasıl ilerliyor?',
    answer:
      'İlk görüşmede beslenme alışkanlıkları, günlük yaşam, hedefler ve ihtiyaçlar değerlendirilir.',
  },
  {
    question: 'Beslenme planı kişiye özel mi hazırlanıyor?',
    answer:
      'Evet. Planlama, kişinin yaşam biçimi, ihtiyaçları ve hedefleri dikkate alınarak yapılır.',
  },
  {
    question: 'Takip görüşmeleri nasıl yapılıyor?',
    answer:
      'Süreç düzenli görüşmelerle takip edilir ve ihtiyaçlara göre gerekli güncellemeler yapılır.',
  },
]

function FAQ() {
  return (
    <section className="faq-section" id="sss">
      <div className="faq-container">
        <div className="faq-heading">
          <p className="section-label">Sık Sorulan Sorular</p>
          <h2>Merak ettikleriniz</h2>
          <p>
            Danışmanlık süreciyle ilgili sık sorulan soruların yanıtlarını
            burada bulabilirsiniz.
          </p>
        </div>

        <div className="faq-list">
          {faqItems.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ