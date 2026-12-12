import { Phone } from 'lucide-react'
import { site } from '../config/site'

export default function ContactSection() {
  return (
    <section id="contato" className="section">
      <div className="container-x">
        <div className="rounded-[2rem] bg-petrol px-6 py-12 text-center text-paper sm:px-12 sm:py-16">
          <h2 className="mx-auto max-w-2xl font-display text-[1.9rem] leading-[1.15] sm:text-4xl lg:text-5xl">Vamos começar a cuidar do seu sorriso?</h2>
          <p className="mx-auto mt-4 max-w-xl text-paper/80 sm:text-lg">Entre em contato com a Clínica Vida Odontologia e obtenha mais informações sobre os atendimentos.</p>
          <a href={site.phoneHref} className="btn-light mt-8 w-full sm:w-auto"><Phone size={18} />Ligar agora</a>
          <p className="mt-4 text-lg font-medium">{site.phoneDisplay}</p>
        </div>
      </div>
    </section>
  )
}
