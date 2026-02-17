import { motion } from 'framer-motion'
import WhatsAppButton from './WhatsAppButton'
import content from '../content/site.json'

export default function Hero() {
  return (
    <section className="relative">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
          <span className="chip mb-4">Feito à mão • Personalizado</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">{content.hero.title}</h1>
          <p className="text-lg text-text-80 mb-6 max-w-prose">{content.hero.subtitle}</p>
          <div className="flex flex-wrap items-center gap-3">
            <WhatsAppButton />
            <a href="#kits" className="btn btn-accent">Ver kits disponíveis</a>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-text-70 max-w-md">
            {content.hero.bullets.map((b, i) => (<li key={i}>• {b.item}</li>))}
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}>
          <div className="card p-3 md:p-4">
            <img className="rounded-md w-full object-cover aspect-[4/3]" src={content.hero.image} alt="Mesa de papelaria com itens de festa e artesanato" loading="eager" fetchpriority="high" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
