# Finwats — WhatsApp Business CRM

> Self-hosted WhatsApp® Business CRM built on Next.js and Supabase — shared inbox, contacts, sales pipelines, broadcasts, AI reply assistant, and no-code automations on the official WhatsApp Business API.

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](./LICENSE)
[![CI](https://github.com/financilyloans-web/FINWATS/actions/workflows/ci.yml/badge.svg)](https://github.com/financilyloans-web/FINWATS/actions/workflows/ci.yml)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ecf8e?logo=supabase)](https://supabase.com)

## Features

- **Shared inbox** on the official WhatsApp Business API — multiple agents working one number, per-conversation assignment, status, and internal notes.
- **Contacts, tags & custom fields** — CSV import and deduplication.
- **Sales pipelines** (Kanban) — deals linked directly to WhatsApp conversations.
- **Broadcasts** — Meta-approved templates, delivery and read tracking, per-recipient variable substitution.
- **No-code automations & visual flows** — triggers on inbound messages, new contacts, keywords, or schedules; conditional branches, waits, tags, and webhooks.
- **AI reply assistant** — bring your own OpenAI, Anthropic, or OpenAI-compatible API key (stored AES-256-GCM encrypted). One-click AI-drafted replies, optional auto-reply bot with human handoff, and a built-in knowledge base (Postgres full-text + optional pgvector semantic search).
- **Real-time dashboard** — response times, daily message volume, pipeline value, and cross-module activity feed.
- **Team accounts & RBAC** — invite teammates by link with `owner`, `admin`, `agent`, and `viewer` roles.
- **Public REST API (`/api/v1`)** — scoped, revocable `finwats_live_*` API keys and signed `X-Finwats-*` webhooks. See [docs/public-api.md](./docs/public-api.md).
- **MCP server** — connect Finwats to Claude, Cursor, and other MCP clients. Read-only by default with opt-in writes. See [docs/mcp.md](./docs/mcp.md) and [`mcp-server/`](./mcp-server).

## Quick start

```bash
git clone https://github.com/financilyloans-web/FINWATS.git
cd FINWATS
npm install
cp .env.example .env.local   # fill in Supabase + Meta credentials
npm run dev
```

Open <http://localhost:3000>. You'll be redirected to `/login` (or `/dashboard` if already signed in).

The UI ships in English, Korean, Brazilian Portuguese, and Spanish — set `NEXT_PUBLIC_APP_LOCALE` to `en`, `ko`, `pt`, or `es` in `.env.local` (catalogues live in [`messages/`](./messages)).

Prefer containers? See [docs/docker.md](./docs/docker.md) for the Dockerfile + Docker Compose setup.

## Scripts

```bash
npm run dev        # Start local Next.js dev server
npm run build      # Production build
npm run lint       # ESLint check
npm run typecheck  # TypeScript typecheck
npm test           # Vitest unit test suite
```

## Documentation

- [Public REST API](./docs/public-api.md) — API keys (`finwats_live_*`), endpoints, and `X-Finwats-Signature` webhooks
- [MCP Server](./docs/mcp.md) — Connect Claude, Cursor, and other MCP clients
- [Docker deployment](./docs/docker.md) — Dockerfile and Docker Compose setup
- [WhatsApp connection troubleshooting](./docs/whatsapp-connection-troubleshooting.md) — Meta error codes and registration checks
- [Multiple WABAs on one deployment](./docs/multi-waba.md) — Multi-app `META_APP_SECRET` setup
- [Rotating the encryption key](./docs/encryption-key-rotation.md) — Zero-downtime key rotation with `npm run secrets:reencrypt`
- [Auth emails](./docs/auth-emails.md) — Supabase redirect URLs and `/auth/callback`

## Stack

- **App** — Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.
- **Data** — Supabase (Postgres + Auth + Storage + RLS).
- **WhatsApp** — Meta Cloud API (official WhatsApp Business API).

## License & Attribution

[MIT](./LICENSE). Based on the open-source MIT-licensed [wacrm](https://github.com/ArnasDon/wacrm) template, customized and branded for **Finwats**.
