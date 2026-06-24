# Migration Patterns — Legacy to Modern

This document maps each legacy/anti-pattern in the kiosk codebase to its modern target architecture. These are the patterns Devin will migrate via playbooks.

## Pattern Mapping

| # | Legacy Pattern | Where | Modern Target | Playbook |
|---|---------------|-------|---------------|----------|
| 1 | **Angular 9 NgModule** | `app.module.ts` | Angular 17+ standalone components, signals | Framework Upgrade |
| 2 | **Monolithic component (300+ lines)** | `menu.component.ts` | Decomposed: `CategoryTabs`, `ItemGrid`, `ItemCard`, `CartBar`, `SearchBar` | Component Decomposition |
| 3 | **Table-based layout** (`<table><tr><td>`) | `menu.component.html` | CSS Grid / Flexbox with responsive breakpoints | UI Pattern Modernization |
| 4 | **Inline styles everywhere** | All templates | Design tokens + component-scoped SCSS/CSS | Design System Migration |
| 5 | **Giant global stylesheet (400+ lines, `!important`)** | `src/styles.css` | Scoped component styles, CSS custom properties, utility classes | Design System Migration |
| 6 | **Full-screen takeover navigation** | `/customize/:id` route | Modal overlay / bottom sheet with `@angular/cdk` | UI Pattern Modernization |
| 7 | **jQuery mixed in** | `legacy-helpers.ts` | Angular Animations API / CSS transitions | jQuery Removal |
| 8 | **Global mutable state (BehaviorSubject + push)** | `order.service.ts` | NgRx / Angular Signals with immutable state | State Management Migration |
| 9 | **Hardcoded menu data** | `menu-data.service.ts` | REST/GraphQL API with HttpClient, caching, error handling | API Abstraction |
| 10 | **No accessibility** | All templates | ARIA attributes, keyboard nav, `aria-label`, alt text, color contrast | Accessibility Remediation |
| 11 | **Magic strings / config** | `kiosk-config.service.ts` | Typed config interface, environment-based injection | Config Modernization |
| 12 | **Loose TypeScript (`strict: false`, `any`)** | `tsconfig.json`, all `.ts` | `strict: true`, typed interfaces, no `any` | Type Safety Migration |

## Playbook Summaries

### 1. Component Decomposition
- Break `MenuComponent` (300+ lines) into 5+ focused components
- Each component < 100 lines, single responsibility
- Use `@Input()` / `@Output()` for parent-child communication

### 2. Design System Migration
- Extract hardcoded hex colors into CSS custom properties (design tokens)
- Replace inline styles with component-scoped SCSS
- Eliminate `!important` overrides
- Reduce `styles.css` to a minimal reset + token definitions

### 3. UI Pattern Modernization
- Replace `<table>` layout with CSS Grid
- Replace full-screen `/customize/:id` route with a modal overlay
- Add responsive breakpoints

### 4. State Management Migration
- Replace raw `BehaviorSubject` + mutable arrays with NgRx Store or Angular Signals
- Enforce immutable state updates
- Components consume state via selectors, not direct service access
