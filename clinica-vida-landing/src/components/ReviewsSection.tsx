import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Quote } from 'lucide-react'
import { reviews as defaultReviews, type Review } from '../config/reviews'
import Stars from './Stars'

function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setSeen(true)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen] as const
}

export default function ReviewsSection({ reviews = defaultReviews }: { reviews?: Review[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [wrap, seen] = useInView<HTMLDivElement>()
  const scrollBy = (dir: 1 | -1) => {
    const t = track.current
    if (t) t.scrollBy({ left: dir * (t.clientWidth * 0.85), behavior: 'smooth' })
  }
  const cols = reviews.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
  return (
    <section id="avaliacoes" className="section">
      <div className="container-x">
        <h2 className="h2 text-petrol">Quem conhece, recomenda.</h2>
        <p className="mt-4 max-w-2xl text-base text-ink/75 sm:text-lg">
          A opinião de quem já viveu a experiência é uma das melhores formas de conhecer um atendimento.
        </p>
        <div ref={wrap} className="mt-10">
          <ul ref={track} role="list" aria-label="Avaliações de pacientes"
            className={`-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0 ${cols}`}>
            {reviews.map((r, i) => (
              <li key={r.id} style={{ transitionDelay: `${i * 90}ms` }}
                className={`w-[85%] shrink-0 snap-center transition-all duration-700 motion-reduce:transition-none sm:w-[60%] md:w-auto ${seen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'}`}>
                <figure className="flex h-full flex-col rounded-3xl border border-petrol/10 bg-white p-6 shadow-[0_8px_24px_-14px_rgba(14,77,82,0.35)] sm:p-7">
                  <div className="flex items-center justify-between">
                    <span role="img" aria-label={`${r.rating} de 5 estrelas`}><Stars className="h-5 w-5" /></span>
                    <Quote className="h-6 w-6 text-sand" aria-hidden />
                  </div>
                  <blockquote className="mt-5 flex-1 font-display text-xl leading-snug text-ink">“{r.text}”</blockquote>
                  <figcaption className="mt-6 border-t border-petrol/10 pt-4 text-sm">
                    <p className="font-semibold text-ink">{r.author}</p>
                    <p className="mt-1 text-ink/65">
                      Fonte:{' '}
                      {r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">{r.source}<ExternalLink size={12} aria-hidden /></a> : r.source}
                      {r.date ? ` · ${r.date}` : ''}
                    </p>
                    <p className="mt-3 inline-block rounded-full bg-petrol/10 px-3 py-1 text-xs font-medium text-petrol">Avaliação pública</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          {reviews.length > 1 && (
            <div className="mt-4 flex justify-center gap-3 md:hidden">
              <button onClick={() => scrollBy(-1)} aria-label="Avaliação anterior" className="grid h-12 w-12 place-items-center rounded-full border border-petrol/30 text-petrol"><ChevronLeft /></button>
              <button onClick={() => scrollBy(1)} aria-label="Próxima avaliação" className="grid h-12 w-12 place-items-center rounded-full border border-petrol/30 text-petrol"><ChevronRight /></button>
            </div>
          )}
        </div>
        <p className="mt-8 max-w-2xl text-sm text-ink/65">
          Trechos reproduzidos como publicados em diretório público, com a identificação exibida pela fonte. Não foram editados.
        </p>
      </div>
    </section>
  )
}
