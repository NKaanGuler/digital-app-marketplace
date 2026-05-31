# Digital App Marketplace

A mobile-first web app matching your UI mockups: login, sign up, home, categories, and app detail screens with AI scores, ratings, and glass-style cards.

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (includes npm)

## Run locally

```bash
cd C:\Users\pc\Projects\digital-app-marketplace
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Screens & navigation

| Route | Screen |
|-------|--------|
| `/login` | Login (default) |
| `/signup` | Create account |
| `/home` | Home — search, categories, recommendations |
| `/categories` | Category grid (searchable) |
| `/category/:id` | Apps in a category |
| `/search` | Full app search |
| `/profile` | User profile & installed library |
| `/app/:id` | App detail (`spotify`, `duolingo`, `notion`, `figma`, `minecraft`, `slack`) |

## Features

- **Working auth** — login/sign-up with validation; session saved in `localStorage`
- **Search** — live filter on home; dedicated search page via bottom nav
- **Categories** — tap a category card to browse apps; filter categories by name
- **Install** — adds apps to your library (profile page); toast feedback
- **Social login** — demo Google/Apple/Facebook sign-in
- **Password toggle** — show/hide on all password fields
- **Toasts** — notifications for actions (bell, install, share, etc.)

## Stack

- React 19 + TypeScript
- Vite
- React Router
- Lucide icons
- CSS (lavender gradient theme from your designs)
