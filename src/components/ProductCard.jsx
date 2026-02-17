import { motion } from 'framer-motion'

export default function ProductCard({ title, image, badge }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="card overflow-hidden hover:ring-1 hover:ring-accent2-20 transition">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={image} alt={title} loading="lazy" className="w-full h-full object-cover transition group-hover:scale-105" />
      </div>
      <div className="p-4">
        {badge && <div className="chip mb-2 w-fit">{badge}</div>}
        <h3 className="font-semibold">{title}</h3>
      </div>
    </motion.div>
  )
}
