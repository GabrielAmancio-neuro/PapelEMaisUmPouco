# Papel e Mais um Pouco — Landing Page

Landing page moderna para papelaria com Vite + React, Tailwind CSS, Framer Motion e Lucide-React.

## Como usar
1. Instale dependências:
```bash
npm install
```
2. Configure variáveis:
```bash
cp .env.example .env
# Edite VITE_WHATSAPP_NUMBER e VITE_WHATSAPP_MESSAGE
```
3. Rode em desenvolvimento:
```bash
npm run dev
```
4. Build de produção:
```bash
npm run build
npm run preview
```

## Variáveis de Ambiente
Crie um `.env` a partir de `.env.example` e ajuste:
```
VITE_WHATSAPP_NUMBER=55XXXXXXXXXXX
VITE_WHATSAPP_MESSAGE=Olá! Vi seus kits de festa personalizados e gostaria de um orçamento.
VITE_SHOPEE_URL=https://shopee.com.br/sua-loja
```

## Paleta
Paleta padrão e definitiva: Logo Pop (cores do logo). Veja [src/styles/index.css](src/styles/index.css) e [src/README_PALETTES.md](src/README_PALETTES.md).

## Observações
- Sem loja física: rodapé e seções ajustadas para atendimento online.
- Foco: kits de festa personalizados, pacotes prontos, agendas, topos de bolo e adesivos.
- Imagens: placeholders (Unsplash/Pexels) — substitua quando desejar.

## SEO
- Ajuste domínio em: `index.html` (tags `canonical`, `og:url`, `og:image`), `public/robots.txt` e `public/sitemap.xml`.
- Metatags Open Graph/Twitter e JSON‑LD (Organization) já incluídos.
- Imagens com `loading="lazy"` (exceto a principal do Hero, priorizada para LCP).
