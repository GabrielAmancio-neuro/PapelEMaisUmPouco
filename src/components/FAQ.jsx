import SectionHeader from './SectionHeader'
import content from '../content/site.json'

export default function FAQ() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader eyebrow="FAQ" title="Perguntas frequentes" />
        <div className="grid md:grid-cols-3 gap-6">
          {content.faq.map((f, i) => (
            <div key={i} className="card p-6">
              <h3 className="font-semibold mb-2">{f.q}</h3>
              <p className="text-text-80">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
