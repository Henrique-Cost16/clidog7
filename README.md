# Clidog — Pet Shop & Clínica Veterinária

Site moderno e responsivo para o **Clidog**, pet shop e clínica veterinária localizado na Costa Azul, Salvador — BA.

## Stack

- [React 19](https://react.dev/)
- [TanStack Start](https://tanstack.com/start) — full-stack framework com SSR e server functions
- [TanStack Router](https://tanstack.com/router) — roteamento type-safe
- [Tailwind CSS v4](https://tailwindcss.com/) — estilização utilitária
- [Cloudflare Workers](https://workers.cloudflare.com/) — deploy serverless na edge

## Pré-requisitos

- [Node.js](https://nodejs.org/) >= 22.12.0
- [Bun](https://bun.sh/) >= 1.0 (recomendado) ou npm/yarn/pnpm

## Instalação

```bash
bun install
```

## Desenvolvimento

```bash
bun run dev
```

O servidor de desenvolvimento iniciará em `http://localhost:3000`.

## Build

```bash
bun run build
```

## Preview local (Cloudflare Workers)

```bash
bun run preview
```

## Deploy

```bash
bun run deploy
```

Requer autenticação no Cloudflare (`wrangler login`).

## Estrutura

```text
src/
  routes/          — Rotas do TanStack Router
  components/      — Componentes UI reutilizáveis (shadcn)
  assets/          — Imagens e logo
  styles.css       — Design tokens e tema Tailwind
  server.ts        — Entrypoint SSR (Cloudflare Workers)
  start.ts         — Configuração de middlewares TanStack Start
wrangler.jsonc     — Configuração do Cloudflare Workers
vite.config.ts    — Configuração do Vite
```

## Dados do negócio

As informações exibidas no site (endereço, telefone, avaliações, horário) são baseadas nos dados públicos do perfil Google do Clidog.

## Licença

Este projeto é de uso exclusivo do Clidog. Todos os direitos reservados.
