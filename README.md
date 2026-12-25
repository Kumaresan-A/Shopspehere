# ShopSphere

An e-commerce product discovery, catalog management, and analytics dashboard application built with **React**, **TypeScript**, **Vite**, **TanStack Query**, **Zustand**, and **Tailwind CSS v4**.

> **Live Demo:** [https://shopspehere-chi.vercel.app/](https://shopspehere-chi.vercel.app/)

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + TypeScript (Strict) |
| Build Tool | Vite 8 |
| Server State | TanStack Query v5 |
| Client State | Zustand v5 (with `persist`) |
| HTTP Client | Axios (with normalized error interceptor) |
| Routing | React Router v7 (lazy-loaded routes) |
| Styling & Icons | Tailwind CSS v4 + Lucide React |
| Forms & Validation | React Hook Form + Zod |
| Charts & Toasts | Recharts + Sonner |
| Testing | Vitest + React Testing Library + jsdom |
| API | [DummyJSON Products API](https://dummyjson.com/docs/products) |

---

## Features

- **Product Discovery & Catalog**: Debounced search, category filtering, multi-option sorting, configurable pagination, infinite scroll mode, and URL-synchronized state.
- **Product Details**: Dedicated details page and slide-over drawer mode with image gallery, ratings, stock badges, breadcrumbs, and related products.
- **Product Management (CRUD)**: Create, edit, and delete products with **React Hook Form + Zod** validation, optimistic cache updates, automatic rollback on error, and **Sonner** toast notifications.
- **Shopping Cart & Wishlist**: Persistent **Zustand** stores with stock-aware quantity normalization, duplicate prevention, selector-based subscriptions, and live header badges.
- **Analytics Dashboard**: Interactive **Recharts** visualizations for category and price distributions alongside catalog, cart, and wishlist KPI metric cards.
- **Accessibility & UX**: Light/dark theme persistence, responsive collapsible navigation, skip-to-content link, focus-trapped modals/dialogs/drawers, ARIA live regions, offline/reconnected banner, and route-level Error Boundaries.

---

## Architecture Overview

ShopSphere separates **server state** (TanStack Query) from **client state** (Zustand) inside a feature-based directory structure:

```mermaid
flowchart TB
  UI["Pages & Feature Components"]
  Router["React Router v7 (Lazy Routes + Suspense)"]
  ServerState["TanStack Query (Cache, Prefetch, Optimistic Mutations)"]
  ClientState["Zustand Stores (Cart, Wishlist, UI Theme/Sidebar)"]
  API["Axios Client (src/lib/axios.ts)"]
  DummyJSON["DummyJSON REST API"]
  LocalStorage["Browser localStorage"]

  Router --> UI
  UI --> ServerState
  UI --> ClientState
  ServerState --> API
  API --> DummyJSON
  ClientState --> LocalStorage
```

### Folder Structure

```text
src/
├── app/
│   ├── providers/        # AppProvider, QueryProvider
│   └── routers/          # Lazy-loaded route definitions
├── components/
│   ├── common/           # ErrorBoundary, NetworkStatusBanner
│   ├── layout/           # MainLayout, Header, Sidebar
│   └── ui/               # Modal, ConfirmDialog, Dropdown, FormField, OptimizedImage
├── features/
│   ├── cart/             # Cart page, components, hooks, store, utils
│   ├── dashboard/        # Analytics page, KPI cards, Recharts charts, metrics utils
│   ├── products/         # API, query keys, CRUD hooks, forms, schemas, list & detail views
│   └── wishlist/         # Wishlist page, components, hooks, store
├── hooks/                # useDebouncedValue, useFocusTrap
├── lib/                  # axios.ts, queryClient.ts
├── pages/                # NotFoundPage
├── store/                # ui.store.ts (theme & sidebar preferences)
└── test/                 # Vitest setup and renderWithProviders helper
```

---

## Getting Started

### Prerequisites

- Node.js 22+
- npm

### Installation

```bash
git clone https://github.com/Kumaresan-A/Shopspehere.git
cd Shopspehere
npm install
```

### Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Base URL for the DummyJSON API | `https://dummyjson.com` |

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local Vite dev server on port 5173 |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the repository |
| `npm run format` | Format files with Prettier |
| `npm run test` | Run Vitest in watch mode |
| `npm run test:run` | Run all Vitest tests once |

---

## Deployment

ShopSphere is configured for **Vercel** with `vercel.json` providing SPA catch-all rewrites so direct visits and refreshes on nested routes (e.g., `/products/1`, `/products/new`, `/cart`) resolve to `index.html`.

---

## Screenshots

Captured from the [live demo](https://shopspehere-chi.vercel.app/).

### Dashboard Overview

Light mode:

![Dashboard overview in light mode](public/screenshots/dashboard-light.png)

Dark mode:

![Dashboard overview in dark mode](public/screenshots/dashboard-dark.png)

### Product Catalog

Grid view:

![Product catalog in paginated grid view](public/screenshots/catalog-grid.png)

Infinite scroll:

![Product catalog in infinite scroll view](public/screenshots/catalog-infinite.png)

Search and sort filters:

![Product catalog with search and sorting filters applied](public/screenshots/catalog-filters.png)

### Product Details

Side drawer:

![Product details opened in the catalog side drawer](public/screenshots/product-details-drawer.png)

Dedicated page:

![Product details page with gallery, pricing, and actions](public/screenshots/product-details-page.png)

### Shopping Cart & Wishlist

Shopping cart:

![Shopping cart with items and order summary](public/screenshots/cart.png)

Wishlist:

![Wishlist with saved products](public/screenshots/wishlist.png)
