export default function SectionHeader({ eyebrow, title, subtitle, id }) {
  return (
    <div id={id} className="text-center max-w-2xl mx-auto mb-10">
      {eyebrow && <div className="chip mx-auto mb-3">{eyebrow}</div>}
      {title && <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-accent">{title}</h2>}
      {subtitle && <p className="text-text/80 mt-2">{subtitle}</p>}
    </div>
  )
}
