export default function WhatsAppButton({ children, className = '' }) {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER || '55XXXXXXXXXXX'
  const msg = encodeURIComponent(
    import.meta.env.VITE_WHATSAPP_MESSAGE || 'Olá! Vi seus kits de festa personalizados e gostaria de um orçamento.'
  )
  const href = `https://wa.me/${number}?text=${msg}`
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn btn-primary ${className}`}>
      {children || 'Falar no WhatsApp'}
    </a>
  )
}
