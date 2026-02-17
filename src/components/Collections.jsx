import SectionHeader from './SectionHeader'
import ProductCard from './ProductCard'
import content from '../content/site.json'

export default function Collections() {
  return (
    <section className="py-16 md:py-20" id="kits">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader
          eyebrow="Kits personalizados"
          title="Temas que encantam e combinam com você"
          subtitle="Escolha um tema dos mais pedidos ou peça do seu jeitinho — cores, nomes e detalhes sob medida."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.kits.map((k, i) => (
            <ProductCard key={i} {...k} />
          ))}
        </div>
      </div>
    </section>
  )
}
