# Clínica Vida Odontologia — Landing page (demonstração comercial)

React + Vite + TypeScript + Tailwind CSS + Lucide React.

## Rodar localmente
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera /dist
```

## Publicar no GitHub Pages
1. Crie um repositório e envie o projeto para a branch `main`.
2. Em **Settings → Pages → Source**, escolha **GitHub Actions**.
3. A cada push, o workflow `.github/workflows/deploy.yml` publica o site. O `base: './'` do Vite funciona em qualquer subcaminho.

## Onde editar
- `src/config/site.ts`: telefone, endereço, nota, links.
- `src/config/images.ts`: **todas** as imagens (arquivos em `public/images`).
- `src/components/ServicesSection.tsx`: conteúdo genérico; inclua convênios, pós-cirúrgico ou atendimento inclusivo somente após confirmação.
- `src/components/TrustSection.tsx`: espaço reservado para avaliações verificadas.

## Pendências de confirmação
- Nota 5,0 e 536 avaliações são dados públicos da pesquisa inicial, não em tempo real.
- Convênios, acompanhamento pós-cirúrgico, atendimento inclusivo e humanizado: não apresentados como fatos.
- WhatsApp: não incluído (disponibilidade não confirmada).
- A foto atual é ilustrativa; troque por fotos reais da clínica com autorização.
