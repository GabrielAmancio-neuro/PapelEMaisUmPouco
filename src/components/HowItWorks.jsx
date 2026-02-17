import SectionHeader from './SectionHeader'
import { Sparkles, Brush, PartyPopper } from 'lucide-react'

const steps = [
  { icon: Sparkles, title: 'Ideia & Tema', text: 'Você conta o tema, cores e referências.' },
  { icon: Brush, title: 'Criação', text: 'Desenhamos seus itens com carinho e atenção.' },
  { icon: PartyPopper, title: 'Pronto pra festa', text: 'Acabamento caprichado e tudo combinado com você.' },
]

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader
          eyebrow="Como funciona"
          title="Do sonho à mesa posta"
          subtitle="Um processo simples, transparente e cheio de carinho."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div key={i} className="card p-6 text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-accent3-20 flex items-center justify-center mb-4">
                <s.icon className="h-6 w-6 text-accent3" />
              </div>
              <h3 className="font-semibold mb-1">{s.title}</h3>
              <p className="text-text-80">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
