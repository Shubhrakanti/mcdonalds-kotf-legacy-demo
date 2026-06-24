# McDonald's Kiosk of the Future — Legacy Demo

A **deliberately legacy** McDonald's self-order kiosk web app built with Angular 9 and intentionally dated patterns. This repository exists to showcase **Devin-driven modernization** — demonstrating how Devin can migrate a legacy frontend codebase to modern architecture via playbooks.

> **This is a demo/sales artifact**, not a production application. McDonald's branding and imagery uses publicly hosted placeholder image URLs for demo purposes only.

---

## &#9888; This Codebase is Intentionally Legacy/Hacky

The following anti-patterns are **deliberate** — they exist so we can demonstrate Devin migrating each one to its modern equivalent:

| # | Anti-Pattern | Details |
|---|-------------|---------|
| 1 | **Angular 9 (old)** | NgModule-based, no standalone components, RxJS 6 with manual `.subscribe()` and no unsubscribe cleanup |
| 2 | **Monolithic component** | `menu.component.ts` is 300+ lines — does category nav, item grid, search, and add-to-cart all in one file |
| 3 | **Table-based layout** | `<table><tr><td>` used for the menu grid instead of CSS Grid/Flexbox |
| 4 | **Inline styles everywhere** | `style="background-color:#DA291C; ..."` scattered across all templates |
| 5 | **Giant global stylesheet** | `src/styles.css` is 400+ lines with `!important` overrides and hardcoded hex colors |
| 6 | **Full-screen takeover nav** | Item customization navigates to `/customize/:id` instead of using a modal/overlay |
| 7 | **jQuery mixed in** | jQuery used for DOM animations (`fadeIn`, `slideDown`) via `legacy-helpers.ts` |
| 8 | **Global mutable state** | `order.service.ts` uses raw `BehaviorSubject` with mutable array `.push()` |
| 9 | **Hardcoded menu data** | `menu-data.service.ts` returns a hardcoded JS array — no API layer |
| 10 | **No accessibility** | Zero ARIA attributes, missing alt text, low-contrast text |
| 11 | **Magic strings** | `kiosk-config.service.ts` full of hardcoded config values |
| 12 | **Loose TypeScript** | `strict: false` in tsconfig, `any` types used throughout |

---

## Setup & Run

**Prerequisites:** Node.js 12.x (Angular 9 does not support newer Node versions)

```bash
# Install dependencies
npm install

# Start the dev server
npm start
# or
npx ng serve

# Open in browser
open http://localhost:4200
```

**Build for production:**
```bash
npm run build
```

---

## App Screens

1. **Welcome / Attract Screen** — Full-screen McDonald's branding with golden arches, "I'm Lovin' It" tagline, and "Touch to Start" button
2. **Menu Screen** — Category tabs (Burgers, Chicken & Fish, Fries & Sides, Desserts, Drinks, Happy Meal), table-based item grid with food images and prices, cart summary bar
3. **Customize Screen** — Full-screen takeover at `/customize/:id` to choose size, remove ingredients, set quantity
4. **Cart / Order Summary** — Item list with quantity controls, subtotal, tax, total
5. **Checkout / Confirmation** — Place order button, processing animation, order number confirmation

---

## Project Structure

```
src/
  index.html
  main.ts
  styles.css                    (400+ lines, !important, hardcoded hex)
  app/
    app.module.ts               (single giant NgModule)
    app.component.ts
    app-routing.module.ts
    welcome/                    (attract screen)
    menu/                       (300+ line monolith + table layout)
    customize/                  (full-screen takeover route)
    cart/                       (order summary)
    checkout/                   (confirmation)
    shared/
      menu-data.service.ts      (hardcoded data array)
      order.service.ts          (global mutable state)
      kiosk-config.service.ts   (magic strings)
      legacy-helpers.ts         (jQuery DOM manipulation)
docs/
  migration-patterns.md         (legacy -> modern mapping table)
```

---

## Modernization Targets

These are the four playbook-driven migration patterns Devin will demonstrate:

### 1. Component Decomposition
Break the 300+ line `MenuComponent` into focused, single-responsibility components: `CategoryTabs`, `ItemGrid`, `ItemCard`, `CartBar`, `SearchBar`.

### 2. Design System Migration
Replace hardcoded hex colors and inline styles with CSS custom properties (design tokens) and component-scoped styles. Eliminate `!important` overrides.

### 3. UI Pattern Modernization
Replace `<table>` layout with CSS Grid. Convert the full-screen `/customize/:id` route into a modal overlay using `@angular/cdk`.

### 4. State Management Migration
Replace raw `BehaviorSubject` + mutable arrays with NgRx Store or Angular Signals. Enforce immutable state updates with selectors.

See [`docs/migration-patterns.md`](docs/migration-patterns.md) for the full mapping table.

---

## Notes

- **Branding/imagery**: All McDonald's product images use publicly hosted URLs (Wikimedia Commons). The golden arches logo is rendered as an inline SVG. These are placeholder/demo images only.
- **jQuery**: Included as a dependency and used in `legacy-helpers.ts` for DOM animations — this is a deliberate legacy pattern.
- **No tests**: Tests are intentionally omitted from this legacy demo to reflect the "no test coverage" anti-pattern common in legacy codebases.
