import { site } from '../config/site'
import { CalendarCheck, ShieldCheck, Smile } from 'lucide-react'

// Conteúdo genérico: convênios, pós-cirúrgico e inclusão ainda NÃO confirmados.
// Quando a clínica confirmar, inclua os itens neste array.
const items = [
  { icon: CalendarCheck, title: 'Consultas de rotina', text: 'Visitas regulares ao dentista ajudam a acompanhar a saúde bucal ao longo do tempo.' },
  { icon: ShieldCheck, title: 'Prevenção', text: 'Cuidados no dia a dia e avaliação profissional ajudam a evitar problemas maiores.' },
  { icon: Smile, title: 'Acompanhamento', text: 'Manter contato com a equipe facilita tirar dúvidas e entender os próximos passos.' },
]

export default function ServicesSection() {
  return (
    <section id="atendimento" className="section bg-sand-light">
      <div className="container-x">
        <h2 className="h2 max-w-2xl text-petrol">A importância do acompanhamento odontológico.</h2>
        <p className="mt-4 max-w-2xl text-base text-ink/75 sm:text-lg">
          Conteúdo informativo geral. Para saber quais atendimentos e formas de pagamento a clínica oferece, fale diretamente com a equipe.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl bg-paper p-6 sm:p-7">
              <Icon className="h-7 w-7 text-petrol" aria-hidden />
              <h3 className="mt-5 font-display text-xl text-petrol">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink/70">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-3xl border border-petrol/15 bg-paper p-6 sm:p-8">
          <h3 className="font-display text-xl text-petrol">Procedimentos associados ao perfil da clínica</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {['Consulta geral', 'Limpeza dental', 'Implantes', 'Alinhadores/Invisalign', 'Aparelho ortodôntico'].map(t => (
              <li key={t} className="rounded-full bg-sand-light px-4 py-2 text-sm font-medium">{t}</li>
            ))}
          </ul>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/70">
            Lista indicativa, retirada de um diretório empresarial: o cadastro não detalha quais especialidades estão disponíveis a cada momento. Avaliações publicadas também citam atendimento relacionado a ATM/DTM e tratamento estético. Confirme diretamente com a clínica a especialidade, o profissional responsável, os convênios aceitos e os valores.{' '}
            <a href={site.proceduresSource} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Fonte: cnpj.biz</a>
          </p>
        </div>
      </div>
    </section>
  )
}
