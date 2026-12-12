import { site } from '../config/site'
import { images } from '../config/images'

export default function AboutSection() {
  return (
    <section id="sobre" className="section">
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <img src={images.about.src} alt={images.about.alt} loading="lazy" className="aspect-[4/3] w-full rounded-[1.75rem] object-cover lg:order-1" style={{ objectPosition: '30% 60%' }} />
        <div>
          <h2 className="h2 text-petrol">Cuidado odontológico com atenção às pessoas.</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Cada pessoa merece ser recebida com atenção e respeito. A proposta da Clínica Vida Odontologia é oferecer uma experiência acolhedora, colocando o cuidado com a saúde bucal em primeiro lugar.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/75">
            A clínica fica no Centro de Campinas, na sala 1001 da Rua Barão de Jaguara, 655, e consta com situação cadastral ativa e atividade principal de atendimento odontológico.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/75">
            Avaliações publicadas por pacientes em diretório descrevem o consultório como limpo, organizado e bem estruturado, com atenção durante as consultas e explicações detalhadas. Há também relato positivo sobre o atendimento a paciente com deficiência auditiva. São relatos de pacientes, não promessas da clínica.{' '}
            <a href={site.dentmapUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Fonte: DentMap</a>
          </p>
          <p className="mt-6 rounded-2xl bg-sand-light p-5 text-sm leading-relaxed text-ink/70">
            Imagens ilustrativas, a serem substituídas por fotos reais da clínica.
          </p>
        </div>
      </div>
    </section>
  )
}
