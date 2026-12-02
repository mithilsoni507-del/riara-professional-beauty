# Riara Professional — Storefront

A premium, mobile-first e-commerce storefront for **Riara Professional**, a brand of professional hair and skin care products.

## Features

- Announcement bar and sticky header with search, account, bag and mobile menu
- Home page: hero, categories, bestsellers, brand story, benefits, testimonials, newsletter, FAQ
- Shop page with search, category filters and sorting by price or rating, plus an empty state
- Slide-out shopping bag with quantity controls, subtotal and free-shipping progress, saved across reloads
- Scroll reveal animations and hover effects that respect the visitor's reduced-motion setting
- Accessible, responsive layout from small phones to large desktops

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React, file-based routing)
- TypeScript
- Tailwind CSS
- Vitest for tests

## Getting started

Requires Node.js 18+ (or Bun).

```sh
git clone <this-repository-url>
cd riara-professional-store
npm install
npm run dev
```

The app runs at http://localhost:8080.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npx vitest run` | Run the test suite |

## Project structure

```text
src/
  assets/            Product and page images
  components/store/  Header, footer, cart drawer, product card and more
  lib/               Product catalogue, cart state and utilities
  routes/            Pages (index = home, shop = catalogue)
  test/              Unit and routing tests
```

## Status

Frontend only. Checkout, accounts and newsletter signup are not connected yet. Product names, prices, reviews and contact details are placeholders.

## Built with Lovable

This project is developed in [Lovable](https://lovable.dev) and kept in two-way sync with this repository.
