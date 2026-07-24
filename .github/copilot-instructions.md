# CardVault — Copilot Instructions

## Project Overview
CardVault is a soccer (football) trading card tracker. Users maintain a personal card collection and can propose trades with other users.

## Tech Stack
- Next.js (App Router) with TypeScript
- Tailwind CSS
- PostgreSQL (Neon)

## Data Model
- **User**: id, username, email, passwordHash, createdAt
- **Card**: id, playerName, team, league, season, rarity, imageUrl
- **CollectionItem**: id, userId → User, cardId → Card, condition, acquiredAt
- **Trade**: id, proposerId → User, receiverId → User, status (proposed/accepted/rejected/completed), createdAt
- **TradeItem**: id, tradeId → Trade, collectionItemId → CollectionItem, offeredBy → User

## Routes
- `/`, `/login`, `/register`
- `/collection`, `/collection/add`
- `/cards/[id]`
- `/players/[id]`
- `/trades`, `/trades/new`, `/trades/[id]`

## Components
- `Header`, `Footer`
- `CardItem`, `CollectionGrid`
- `TradeCard`, `TradeProposalForm`

## Design/Branding
- Primary color: emerald green (`emerald-600`)
- Accent color: amber (`amber-500`)
- Font: Geist (Next.js default)
- Rounded corners: `rounded-md`
- Neutral background (`gray-50`), text (`gray-900`)

## Conventions
- Use TypeScript for all files
- Prefer Server Components by default; use Client Components only when interactivity is needed
- API routes live under `app/api/`
- Keep components in `components/`, one component per file
