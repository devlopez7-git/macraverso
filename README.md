# Macraverso

Landing page de catálogo para a marca de produtos artesanais **Macraverso**.
Vitrine com navegação por seções, carrossel de produtos, demonstração
interativa, galeria de vídeos e contato direto por WhatsApp.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · shadcn/ui (Radix) ·
Framer Motion · React Hook Form + Zod

## Como rodar

```bash
pnpm install
pnpm dev
```

A aplicação sobe em `http://localhost:3000`.

## Estrutura

```
app/            layout e página única com as seções montadas
components/     as 8 seções (header, hero, about, products,
                interactive-demo, videos, contact, footer)
components/ui/  primitivos shadcn/ui
lib/            utilitários
```

## Decisões

- **Página única com âncoras** em vez de rotas: o catálogo é curto e a
  navegação por rolagem reduz o atrito até o WhatsApp, que é onde a venda
  acontece.
- **Animação ligada à rolagem** (`useScroll`/`useTransform`) só no cabeçalho
  e na entrada das seções — movimento como orientação, não como enfeite.
- **Formulário validado no cliente** com React Hook Form + Zod antes de
  abrir a conversa, para o contato já chegar com produto de interesse.
