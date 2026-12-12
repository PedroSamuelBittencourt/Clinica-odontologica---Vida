import Header from './components/Header'
import Hero from './components/Hero'
import TrustSection from './components/TrustSection'
import ReviewsSection from './components/ReviewsSection'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import BenefitsSection from './components/BenefitsSection'
import LocationSection from './components/LocationSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero /><TrustSection /><ReviewsSection /><AboutSection /><ServicesSection />
        <BenefitsSection /><LocationSection /><ContactSection />
      </main>
      <Footer />
    </>
  )
}
