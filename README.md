# FrontierOps Static Site

Static Astro website for FrontierOps, focused on human-AI operational design.

> **Owner:** Richard Fortune

## Stack

- Astro (static output)
- Markdown content collections for articles
- Minimal JavaScript (no client framework)

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Build output is generated in `dist/`.

## Cloudflare Pages deployment

1. Connect this repository in Cloudflare Pages.
2. Build command: `npm run build`
3. Build output directory: `dist`
4. Node.js version: 20+

## Site routes

- `/`
- `/frontier-operations`
- `/services`
- `/manifesto`
- `/about`
- `/articles`
- `/contact`
