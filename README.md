# Koffi

Koffi is a responsive cafe landing page built with React and Vite. It presents a warm, editorial-style coffeehouse experience with an interactive menu, mobile navigation, scroll-reveal animations, a newsletter form, and visit/contact sections.

## Features

- Responsive desktop and mobile layouts
- Category filters for coffee and house specials
- Mobile-friendly navigation menu
- Scroll-triggered reveal animations
- Front-end newsletter confirmation
- Accessible labels and semantic page structure
- Local WebP photography and SVG branding assets

## Tech stack

- React 19
- Vite 8
- JavaScript (ES modules)
- CSS
- ESLint

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal, typically `http://localhost:5173`.

### Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Create an optimized production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Project structure

```text
.
├── public/
│   ├── images/        # Menu, story, hero, and lifestyle images
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/        # Source assets
│   ├── App.jsx        # Page content and interactions
│   ├── App.css        # Responsive styles and animations
│   └── main.jsx       # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## Customization

Most of the visible content is defined directly in `src/App.jsx`:

- Update `menuItems` to change menu products, prices, categories, and images.
- Update text and links in the page sections to customize the brand story and contact details.
- Replace images in `public/images/` and keep their paths in `src/App.jsx` relative to the public directory (for example, `/images/latte-art.webp`).
- Adjust colors, typography, layouts, and animations in `src/App.css`.

### Image paths

Images served from `public/` must be referenced with a root-relative URL:

- `/images/latte-art.webp`
- `/images/black-coffee.webp`
- `/images/cafe-cups.webp`
- `/images/sunny-lattes.webp`
- `/images/takeaway.webp`
- `/images/two-cups.webp`

Do not prefix these URLs with `public/` or `src/`.

The newsletter currently validates and confirms signups in the browser only; it is not connected to an email or mailing-list service.

## Production build

```bash
npm run build
```

Deploy the generated `dist/` directory to any static web host, such as Netlify, Vercel, Cloudflare Pages, or GitHub Pages.
