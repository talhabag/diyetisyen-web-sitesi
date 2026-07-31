import './App.css'
import Header from './components/Header'
import About from './components/About'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Process from './components/Process'
import FAQ from './components/FAQ'
import FloatingWhatsApp from './components/FloatingWhatsApp'

function App() {
  return (
    <>
      <Header />

      <main id="anasayfa">
        <section className="hero">
          <div className="hero-content">
            <p className="hero-label">Kişiye özel beslenme danışmanlığı</p>

            <h1>
              Sağlıklı beslenmeyi
              <span> yaşam tarzına dönüştürün.</span>
            </h1>

            <p className="hero-description">
              İhtiyaçlarınıza, yaşam biçiminize ve hedeflerinize uygun,
              sürdürülebilir bir beslenme süreci oluşturun.
            </p>

            <a className="hero-button" href="#iletisim">
              Görüşme için iletişime geç
            </a>
          </div>
        </section>

        <About />
        <Services />
        <Process />
        <FAQ />
        <Contact />
        <Footer />
        <FloatingWhatsApp />
      </main>
    </>
  )
}

export default App