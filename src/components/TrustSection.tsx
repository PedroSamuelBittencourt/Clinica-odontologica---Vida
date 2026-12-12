import { site } from '../config/site'
import Stars from './Stars'

export default function TrustSection() {
  return (
    <section className="section bg-petrol text-paper">
      <div className="container-x grid gap-8 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-12">
        <div className="text-center md:text-right">
          <p className="font-display text-6xl sm:text-7xl">{site.rating}</p>
          <div className="mt-2 flex items-center justify-center gap-2 md:justify-end"><Stars className="h-5 w-5" /></div>
          <p className="mt-2 text-lg font-medium">{site.rating} estrelas no Google</p>
        </div>
        <div className="mx-auto hidden h-24 w-px bg-paper/25 md:block" />
        <div className="text-center md:text-left">
          <p className="font-display text-6xl sm:text-7xl">{site.reviews}</p>
          <p className="mt-2 text-lg font-medium">{site.reviews} avaliações identificadas</p>
        </div>
      </div>
      <p className="container-x mt-10 text-center text-sm text-paper/70">
        Dados públicos identificados em pesquisa inicial no Google; não são informações em tempo real.
      </p>
      <p className="container-x mt-4 text-center text-sm text-paper/70">
        Um diretório odontológico (DentMap) registra nota 5,0/5 com base em 452 avaliações do Google. Por virem de agregadores, os números podem mudar com novas avaliações.{' '}
        <a href={site.dentmapUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Ver fonte</a>
      </p>
    </section>
  )
}
