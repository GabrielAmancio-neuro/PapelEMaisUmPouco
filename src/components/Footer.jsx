import WhatsAppButton from './WhatsAppButton'
import content from '../content/site.json'

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-accent-20 bg-surface-60">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6 items-center">
        <div>
          <div className="font-semibold">Papel e Mais um Pouco</div>
          <p className="text-sm text-text-70 max-w-sm mt-2">{content.footer.description}</p>
        </div>
        <div className="text-sm text-text-70">
          <div>Atendimento online • Sem loja física</div>
          <a className="underline hover:text-primary" href="https://www.instagram.com/papelemaisumpouco/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <div className="flex md:justify-end">
          <WhatsAppButton />
        </div>
      </div>
      <div className="text-center text-xs text-text-70 pb-6">© {new Date().getFullYear()} Papel e Mais um Pouco</div>
    </footer>
  )
}
