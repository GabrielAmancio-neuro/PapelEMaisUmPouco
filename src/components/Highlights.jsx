import SectionHeader from './SectionHeader'
import ProductCard from './ProductCard'
import content from '../content/site.json'

export default function Highlights() {
  return (
    <section className="py-16 md:py-20 bg-accent-20/40">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader
          eyebrow="Destaques"
          title="Mais do que kits"
          subtitle="Agendas, topos de bolo e adesivos para completar seu momento."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {content.highlights.map((k, i) => (
            <ProductCard key={i} {...k} />
          ))}
        </div>
      </div>
    </section>
  )
}
