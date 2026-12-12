import { HeartHandshake, Sparkles, UserRound, PhoneCall } from 'lucide-react'

const items = [
  { icon: UserRound, title: 'Atenção individualizada', text: 'Cada pessoa é única, e o atendimento parte disso.' },
  { icon: Sparkles, title: 'Cuidado com a saúde bucal', text: 'A saúde da boca no centro de cada conversa.' },
  { icon: HeartHandshake, title: 'Acolhimento', text: 'Um ambiente pensado para você se sentir à vontade.' },
  { icon: PhoneCall, title: 'Facilidade de contato', text: 'Um telefone direto para tirar dúvidas e agendar.' },
]

export default function BenefitsSection() {
  return (
    <section className="section">
      <div className="container-x">
        <h2 className="h2 max-w-xl text-petrol">O que orienta o nosso cuidado.</h2>
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <div key={title} className="border-t-2 border-petrol pt-5">
              <Icon className="h-6 w-6 text-petrol" aria-hidden />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink/70">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
