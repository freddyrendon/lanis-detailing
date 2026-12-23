# Lani's Auto Detailing

[![CI](https://github.com/freddyrendon/lanis-detailing/actions/workflows/ci.yml/badge.svg)](https://github.com/freddyrendon/lanis-detailing/actions/workflows/ci.yml)

Website for **Lani's Auto Detailing**, a mobile car detailing business serving Brooklyn and Queens. Customers browse packages, add services to a cart, pick a date and time, and send a booking request without calling.

**Live site:** https://www.lanisdetailing.com

![Lani's Auto Detailing homepage](public/images/og-image.jpg)

## The story

Lani's started with a passion my younger brother and I share: detailing cars. For us it was never just a car wash. It's the meticulous work of bringing a vehicle back to showroom condition: deep-cleaning every seat and crevice, restoring the shine on the paint, and getting every detail right before handing the keys back. Seeing someone's face when they see their car looking brand new again is what keeps us doing it.

Booking used to happen through calls and Instagram DMs, so I built this website: a place where customers can see exactly what we offer, choose a package, and book a time that works for them in a few clicks, while we bring the detail to their doorstep anywhere in Brooklyn and Queens.

This project is where my two passions meet. The care we put into every car is the same care I put into this code: getting the details right, keeping it fast, and making it easy to use.

## Features

- **Service catalog:** detailing packages, individual services and add-ons, with a cart that keeps a running subtotal
- **Booking flow:** calendar with time slots, then a ZIP check that only allows the ~100 Brooklyn/Queens ZIP codes the business serves
- **Booking form:** vehicle year/make/model pulled live from the NHTSA vehicle API; city filled in from the ZIP; request sent to the business by email with EmailJS
- **Booking confirmation** page with the appointment summary
- Responsive layout with a mobile menu, scroll-in animations (Framer Motion), Instagram feed, FAQ and terms pages
- Per-page titles and descriptions (React Helmet) plus link-preview tags for social sharing

## Tech stack

| | |
|---|---|
| UI | React 18, React Router 7, Framer Motion |
| Build | Vite 8 |
| Email | EmailJS |
| Data | NHTSA vPIC API (vehicle makes/models) |
| Hosting | Vercel |
| CI | GitHub Actions (lint + build on every PR) |

## Running locally

Requires Node.js 20.19 or newer.

```bash
git clone https://github.com/freddyrendon/lanis-detailing.git
cd lanis-detailing
npm install
cp .env.example .env   # add your EmailJS IDs to send booking emails
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint (CI fails on any warning) |

## Project structure

```
src/
  pages/        one folder per route (Home, Services, BookingCalendar, BookingForm, ...)
  sections/     shared page sections (Navbar, Footer, cart modal, pricing cards)
  components/   small reusable components (modals, buttons, wrappers)
  context/      CartContext: cart state shared across pages
  hooks/        scroll-in animation helpers (IntersectionObserver)
  data/         services, prices, serviced ZIP codes and their cities
```

## Recent improvements

| | Change |
|---|---|
| Security | Removed a placeholder admin login with credentials in the frontend ([#11](https://github.com/freddyrendon/lanis-detailing/pull/11)), stopped logging customer booking data to the console ([#12](https://github.com/freddyrendon/lanis-detailing/pull/12)), fixed all 14 `npm audit` vulnerabilities by upgrading Vite and React Router ([#13](https://github.com/freddyrendon/lanis-detailing/pull/13)) |
| Performance | Main JavaScript bundle **4.6 MB → 392 kB** by replacing a full US ZIP database with a lookup of served ZIPs and lazy-loading every page ([#16](https://github.com/freddyrendon/lanis-detailing/pull/16)) |
| Code quality | ESLint **116 problems → 0** ([#17](https://github.com/freddyrendon/lanis-detailing/pull/17)), removed unused dependencies and files ([#14](https://github.com/freddyrendon/lanis-detailing/pull/14), [#15](https://github.com/freddyrendon/lanis-detailing/pull/15)) |
| Tooling | CI on every pull request ([#18](https://github.com/freddyrendon/lanis-detailing/pull/18)), social link previews ([#19](https://github.com/freddyrendon/lanis-detailing/pull/19)) |

## Team

Built by [Freddy Rendon](https://github.com/freddyrendon) and [Tara Oliver](https://github.com/Tara-Oliver), for the business my brother and I run together.
