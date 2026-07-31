import './App.css'
import Header from './components/Header'
import About from './components/About'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Process from './components/Process'
import FAQ from './components/FAQ'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import HeroSlider from './components/HeroSlider'

function App() {
  return (
    <>
      <Header />

      <main id="anasayfa">
        <HeroSlider />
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