import { Phone } from 'lucide-react'
import { images } from '../config/images'
import { site } from '../config/site'
import Stars from './Stars'

export default function Hero() {
  return (
    <section id="inicio" className="overflow-hidden bg-sand-light">
      <div className="container-x grid gap-10 py-10 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:py-24">
        <div>
          <h1 className="rise font-display text-[2.3rem] leading-[1.08] text-petrol min-[400px]:text-[2.7rem] sm:text-6xl">
            Seu sorriso merece cuidado em cada detalhe.
          </h1>
          <p className="rise rise-2 mt-5 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Cuidar da saúde bucal também é cuidar do seu bem-estar. Conheça a proposta de atendimento da Clínica Vida Odontologia.
          </p>
          <div className="rise rise-3 mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn-primary"><Phone size={18} />Agendar atendimento</a>
            <a href="#localizacao" className="btn-ghost">Ver localização</a>
          </div>
          <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink/70">
            <span className="flex items-center gap-2"><Stars /><strong className="text-ink">{site.rating} estrelas</strong></span>
            <span>{site.reviews} avaliações identificadas no Google</span>
          </div>
        </div>
        <div className="rise rise-2 relative">
          <div className="absolute -bottom-3 -left-3 hidden h-full w-full rounded-[2rem] bg-petrol/10 sm:block" />
          <img src={images.hero.src} alt={images.hero.alt} className="relative aspect-[4/5] w-full rounded-[1.75rem] object-cover sm:aspect-[5/4] lg:aspect-[4/5]" />
        </div>
      </div>
    </section>
  )
}
