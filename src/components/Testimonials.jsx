import SectionHeader from './SectionHeader'
import content from '../content/site.json'

export default function Testimonials() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader eyebrow="Depoimentos" title="Carinho que aparece nos detalhes" />
        <div className="grid md:grid-cols-3 gap-6">
          {content.testimonials.map((t, i) => (
            <div key={i} className="card p-6">
              <p className="text-text-90">“{t.text}”</p>
              <div className="mt-4 text-sm text-text-70">— {t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
