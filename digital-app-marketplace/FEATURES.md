# Unique Features & Enhancements

## Implemented in this app

### Real brand icons
- **Apps:** Official SVG logos via [Simple Icons](https://simpleicons.org) (Spotify, Netflix, Figma, etc.) with favicon fallback for brands not in the set (Slack, Canva, Minecraft, …).
- **Social login:** Google, Apple, and Facebook use real brand-colored icon buttons.
- **Profile:** DiceBear avatars for email users; provider badge + brand icon for social sign-in.

### Smooth transitions
- Page enter animation (fade + slide) on route change
- Staggered list animations on app cards
- Compare bar slides up from the bottom
- Card hover/active micro-interactions
- Modal fade + pop
- Respects `prefers-reduced-motion`

### Unique marketplace features

| Feature | What it does |
|---------|----------------|
| **AI Insight** | On each app detail page, explains *why* the AI score is high (personalized copy per app). |
| **Wishlist** | Heart on cards/detail — save apps without installing. Shows on Home under “Your wishlist”. |
| **Recently viewed** | Tracks last 8 opened apps; “Recently viewed” section on Home. |
| **App Compare** | Add up to 2 apps (compare icon on cards or detail menu) → floating bar → **Compare** page with side-by-side AI score, ratings, and verdict. |
| **Install / Uninstall** | Library on Profile; uninstall from detail or profile. |

---

## Ideas for future versions

1. **Smart bundles** — “Study pack”, “Creator pack” curated app groups with one-tap install.
2. **Price & subscription tracker** — Show free vs paid, trial length, in-app purchase flags.
3. **Offline mode** — Cache browse data for flaky connections.
4. **Voice search** — “Find me a language learning app under 100MB”.
5. **Friend recommendations** — Share wishlist link; see what friends installed (social layer).
6. **Release notes feed** — Changelog per app when developers publish updates.
7. **Accessibility score** — Badge for screen-reader support, contrast, font scaling.
8. **Regional charts** — Top apps by country/language.
9. **Dark mode** — Theme toggle with persisted preference.
10. **Real OAuth + API** — Backend with Play Store / App Store metadata sync.
