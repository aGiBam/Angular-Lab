# Project Context: Angular-Core-Lab

> **Status:** Preliminary baseline (built from initial architectural inspection; individual feature/shared implementations have not yet been inspected).  
> **Last Analyzed Git Branch:** `newStart` (tracking `origin/newStart`)  
> **Last Analyzed Git Commit:** `deff97e` (`Migrate to SSR`)

---

## 1. Purpose & Technology Stack

- **Purpose:** Interactive Angular Core Lab & Learning Roadmap application (with interactive labs for core Angular concepts and a topic-based learning roadmap).
- **Framework & Versions (Verified in `package.json`):**
  - Angular: `^22.0.0` (`@angular/core`, `@angular/common`, `@angular/compiler`, `@angular/forms`, `@angular/platform-browser`, `@angular/platform-server`, `@angular/router`)
  - Angular SSR / Build / CLI: `@angular/ssr: ^22.3.0`, `@angular/build: ^22.0.0`, `@angular/cli: ^22.0.0`
  - UI & Styling: `primeng: ^22.1.6`, `@primeuix/themes: ^3.1.1`, `tailwindcss: ^4.3.5`, `@tailwindcss/postcss: ^4.3.5`
  - Language / Runtime / Testing: `typescript: ~6.0.2`, `rxjs: ~7.8.0`, `express: ^5.1.0`, `vitest: ^4.0.8`, `jsdom: ^28.0.0`

## 2. Build, Serve & Test Commands (`package.json` & `angular.json`)

- `npm start` (`ng serve`) — dev server (`development` configuration)
- `npm run build` (`ng build`) — production build (`outputMode: "server"`, SSR entry `src/server.ts`, browser entry `src/main.ts`, server entry `src/main.server.ts`)
- `npm run watch` (`ng build --watch --configuration development`)
- `npm test` (`ng test` via `@angular/build:unit-test` / Vitest)
- `npm run serve:ssr:Angular-Core-Lab` (`node dist/Angular-Core-Lab/server/server.mjs`)

## 3. Application Architecture & Directory Responsibilities

- **Architecture Style:** Feature-based standalone Angular 22 architecture with lazy-loaded routes and SSR/Prerendering.
- **Directory Layout (Verified):**
  - `src/app/` — Root application (`app.ts`, `app.config.ts`, `app.routes.ts`, `app.routes.server.ts`, `app.spec.ts`, unused `app.html` & `app.scss`)
  - `src/app/Features/` — Feature modules:
    - `roadmap/` — Main learning roadmap (`roadmap.ts`), topic detail (`topic-detail/`), static data (`data/`), models (`models/roadmap.model.ts`), and progress service (`services/learning-progress.service.ts`)
    - `sidebar/` — Persistent shell navigation (`sidebar.ts`), models (`models/sidebar.model.ts`, `models/index.ts`), and `sidebar.spec.ts`
    - `components/` — Components lab (`components.ts`) and `child-card/`
    - `diretives/` — Directives lab (`diretives.ts`) *(note exact folder spelling: `diretives`)*
    - `pipes/` — Pipes lab (`pipes.ts`)
    - `routing-lab/` — Routing lab (`routing-lab.ts`), guard (`routing-lab.guard.ts`), resolver (`routing-lab.resolver.ts`), and `route-detail/`
    - `routing-playground/` — Isolated Routing Lab playground (`routing-playground.routes.ts`, `routing-playground.ts`, `overview/`, `guards-resolvers/`, `navigation/`, `outlets/`)
    - `meeting-notes/` — Meeting notes feature (`meeting-notes.ts`)
    - `home/` — Present in `Features/` (not currently mapped in `app.routes.ts`)
  - `src/app/Shared/` — Reusable building blocks:
    - `topic-lab/` (`topic-lab.ts`, `topic-lab.html`)
    - `directives/highlight.ts`
    - `pipes/truncate-pipe.ts`
  - `docs/` — Static production build artifacts (`index.html`, `404.html`, `chunk-*.js`, `main-*.js`, `styles-*.css`) from earlier GitHub Pages build (`e463470`).
  - `.agents/rules/learning-protocol.md` — Workspace-specific personal learning protocol (do not modify).

## 4. Entry Points, Bootstrap & Root Shell

- **Root Component (`src/app/app.ts`):** Standalone `App` using inline `template` with a flex layout: `<aside>` hosting `<app-sidebar>` and `<main>` hosting `<router-outlet />`.
- **App Config (`src/app/app.config.ts`):** Provides `provideBrowserGlobalErrorListeners()`, `provideRouter(routes)`, and `provideClientHydration()`.
- **Server Routes (`src/app/app.routes.server.ts`):** Configures `path: '**'` with `RenderMode.Prerender`.

## 5. Routing Architecture (`src/app/app.routes.ts`)

All feature routes use lazy loading via `loadComponent()`:
- `''` → `Roadmap`
- `'roadmap/:topicId'` → `TopicDetail`
- `'learn/:topicId'` → `TopicDetail`
- `'pipes'` → `Pipes`
- `'directives'` → `Diretives`
- `'components'` → `Components`
- `'routing'` → `RoutingLab`, with child `':id'` protected by `canActivate: [routingLabGuard]`, `resolve: { itemData: routingLabResolver }`, loading `RouteDetail`
- `'meeting-notes'` → `MeetingNotes`

## 6. Styling Conventions (`angular.json`, `src/tailwind.css`, `src/styles.scss`)

- Styles order in `angular.json`: `["src/tailwind.css", "src/styles.scss"]` (`inlineStyleLanguage: "scss"`).
- `src/tailwind.css` imports Tailwind v4 (`@import "tailwindcss";`).
- `src/styles.scss` defines dark-mode base (`background-color: #09090b; color: #f4f4f5`), `.lab-card` animation/border/hover/focus styles, and PrimeNG `.p-tooltip` overrides.

## 7. State Management, Data Flow, Component Communication & Services

- **Preliminary / Unverified at Implementation Level:** Specific internal signal usage, `input()`/`output()` contracts, `LearningProgressService` persistence, `routingLabGuard`/`routingLabResolver` logic, and `Shared` component/directive/pipe implementations have **not yet been read** and must be inspected when working on those features.

## 8. Available Project Skills Index

- No project-local `.agents/skills/` directory exists in `c:\Angular-Core-Lab`.
- Global/user skills relevant to Angular (e.g., `angular-developer`, `angular-new-app` under `C:\Users\medo9\.agents\skills\`) are available if needed.

## 9. Known Issues & Architectural Observations (Verified)

- `src/app/app.html` exists in `src/app/`, while `src/app/app.ts` uses an inline `template`, leaving `app.html` unused.
- `src/app/Features/home/` exists, while `''` in `app.routes.ts` currently routes to `Roadmap`.
- `src/app/Features/diretives/` folder and `Diretives` class name use the spelling `diretives` (route path is `'directives'`).
- `git status` at baseline showed `M .gitignore` (uncommitted local modification).
