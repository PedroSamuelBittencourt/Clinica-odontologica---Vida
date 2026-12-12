import { MapPin } from 'lucide-react'
import { site } from '../config/site'

export default function LocationSection() {
  return (
    <section id="localizacao" className="section bg-sand-light">
      <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
        <div>
          <h2 className="h2 text-petrol">Estamos em Campinas esperando por você.</h2>
          <address className="mt-6 flex gap-3 text-lg not-italic leading-relaxed">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-petrol" aria-hidden />
            <span>{site.addressLine1}<br />{site.addressLine2}.</span>
          </address>
          <p className="mt-4 text-sm leading-relaxed text-ink/70">
            Diferentes bases cadastrais confirmam o mesmo endereço, na sala 1001, no Centro de Campinas.
          </p>
          <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7 w-full sm:w-auto">Como chegar</a>
        </div>
        <div className="overflow-hidden rounded-[1.75rem] bg-sand">
          <iframe title="Mapa da Clínica Vida Odontologia em Campinas" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[320px] w-full border-0 sm:h-[400px] lg:h-[440px]" />
        </div>
      </div>
    </section>
  )
}
