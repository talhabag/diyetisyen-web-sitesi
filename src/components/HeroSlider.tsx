import { useEffect, useState } from 'react'

import hero1 from '../assets/images/hero-1.png'
import hero2 from '../assets/images/hero-2.png'
import hero3 from '../assets/images/hero-3.png'
import hero4 from '../assets/images/hero-4.png'
import hero5 from '../assets/images/hero-5.png'

const slides = [hero1, hero2, hero3, hero4, hero5]

function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((previousSlide) =>
        previousSlide === slides.length - 1 ? 0 : previousSlide + 1,
      )
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  function showPreviousSlide() {
    setCurrentSlide((previousSlide) =>
      previousSlide === 0 ? slides.length - 1 : previousSlide - 1,
    )
  }

  function showNextSlide() {
    setCurrentSlide((previousSlide) =>
      previousSlide === slides.length - 1 ? 0 : previousSlide + 1,
    )
  }

  return (
    <section className="premium-hero" id="anasayfa">
      <div className="hero-slides" aria-hidden="true">
        {slides.map((slide, index) => (
          <img
            className={`hero-slide ${
              index === currentSlide ? 'hero-slide-active' : ''
            }`}
            src={slide}
            alt=""
            key={slide}
          />
        ))}
      </div>

      <div className="hero-overlay" />

      <div className="premium-hero-content">
        <p className="premium-hero-label">
          Beslenme ve Diyet Danışmanlığı
        </p>

        <h1>
          Dyt. Rabia Sena
          <span> Aktaş</span>
        </h1>

        <p className="premium-hero-description">
          Kişiye özel, uygulanabilir ve sürdürülebilir bir beslenme süreciyle
          yaşamınıza denge katın.
        </p>

        <a className="premium-hero-button" href="#iletisim">
          Görüşme için iletişime geç
        </a>
      </div>

      <button
        className="hero-arrow hero-arrow-left"
        type="button"
        aria-label="Önceki fotoğraf"
        onClick={showPreviousSlide}
      >
        ‹
      </button>

      <button
        className="hero-arrow hero-arrow-right"
        type="button"
        aria-label="Sonraki fotoğraf"
        onClick={showNextSlide}
      >
        ›
      </button>

      <div className="hero-dots" aria-label="Fotoğraf seçimi">
        {slides.map((_, index) => (
          <button
            className={`hero-dot ${
              index === currentSlide ? 'hero-dot-active' : ''
            }`}
            type="button"
            aria-label={`${index + 1}. fotoğrafı göster`}
            onClick={() => setCurrentSlide(index)}
            key={index}
          />
        ))}
      </div>

      <div className="hero-scroll-text" aria-hidden="true">
        <span>
          SÜRDÜRÜLEBİLİR BESLENME • KİŞİYE ÖZEL DANIŞMANLIK • SAĞLIKLI YAŞAM •
        </span>
        <span>
          SÜRDÜRÜLEBİLİR BESLENME • KİŞİYE ÖZEL DANIŞMANLIK • SAĞLIKLI YAŞAM •
        </span>
      </div>
    </section>
  )
}

export default HeroSlider