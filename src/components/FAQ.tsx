const faqItems = [
  {
    number: '01',
    question: 'Görüşmeler online mı, yüz yüze mi?',
    answer:
      'Danışmanlık hizmeti online veya yüz yüze olarak planlanabilir. Uygun görüşme şekli iletişim sırasında netleştirilir.',
  },
  {
    number: '02',
    question: 'İlk görüşme nasıl ilerliyor?',
    answer:
      'İlk görüşmede beslenme alışkanlıkları, günlük yaşam, hedefler ve ihtiyaçlar değerlendirilir.',
  },
  {
    number: '03',
    question: 'Beslenme planı kişiye özel mi hazırlanıyor?',
    answer:
      'Evet. Planlama, kişinin yaşam biçimi, ihtiyaçları ve hedefleri dikkate alınarak yapılır.',
  },
  {
    number: '04',
    question: 'Takip görüşmeleri nasıl yapılıyor?',
    answer:
      'Süreç düzenli görüşmelerle takip edilir ve ihtiyaçlara göre gerekli güncellemeler yapılır.',
  },
]

function FAQ() {
  return (
    <section className="faq-section" id="sss">
      <div className="faq-background-text" aria-hidden="true">
        SORULAR
      </div>

      <div className="faq-container">
        <div className="faq-heading">
          <p className="section-label">
            <span />
            Sık Sorulan Sorular
          </p>

          <h2>
            Merak ettiğiniz
            <em> soruların yanıtları.</em>
          </h2>

          <p>
            Danışmanlık süreciyle ilgili sık sorulan soruların yanıtlarını
            burada bulabilirsiniz.
          </p>

          <a className="faq-contact-link" href="#iletisim">
            Sorunuz için iletişime geçin
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="faq-list">
          {faqItems.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span className="faq-number">{item.number}</span>

                <span className="faq-question">{item.question}</span>

                <span className="faq-icon" aria-hidden="true">
                  <span />
                  <span />
                </span>
              </summary>

              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ