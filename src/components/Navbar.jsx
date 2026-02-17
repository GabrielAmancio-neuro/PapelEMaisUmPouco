import { ShoppingBag, Phone } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'

export default function Navbar() {
  const shopee = import.meta.env.VITE_SHOPEE_URL || '#'
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-bg-80 border-b border-kraft-30">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <span className="h-8 w-8 rounded-full bg-accent2-20 border border-accent2-20 inline-block" />
          <span className="font-semibold tracking-tight group-hover:text-primary transition">Papel e Mais um Pouco</span>
        </a>
        <div className="flex items-center gap-2">
          <a href={shopee} target="_blank" rel="noopener" className="btn btn-accent" aria-label="Ver loja na Shopee">
            <ShoppingBag className="h-5 w-5" />
            <span className="hidden sm:inline">Loja na Shopee</span>
          </a>
          <WhatsAppButton>
            <Phone className="h-5 w-5" />
            <span className="hidden sm:inline">Orçar pelo WhatsApp</span>
          </WhatsAppButton>
        </div>
      </div>
    </header>
  )
}
