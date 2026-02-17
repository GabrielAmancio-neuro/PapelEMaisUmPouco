import SectionHeader from './SectionHeader'
import content from '../content/site.json'

export default function InstagramGrid() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader
          eyebrow="Instagram"
          title="Siga e veja nosso dia a dia"
          subtitle="Mais inspirações, bastidores e novidades por lá."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {content.instagramImages.map((o, i) => (
            <a key={i} href="https://www.instagram.com/papelemaisumpouco/" target="_blank" rel="noopener noreferrer" className="group block">
              <div className="overflow-hidden rounded-md ring-1 ring-transparent group-hover:ring-accent3-20 transition">
                <img src={o.image} alt="Feed Instagram Papel e Mais um Pouco" loading="lazy" className="aspect-square object-cover group-hover:scale-105 transition" />
              </div>
            </a>
          ))}
        </div>
        <div className="text-center mt-6">
          <a href="https://www.instagram.com/papelemaisumpouco/" target="_blank" rel="noopener noreferrer" className="btn btn-accent">Ver mais no Instagram</a>
        </div>
      </div>
    </section>
  )
}
