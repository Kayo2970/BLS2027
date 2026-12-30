# Bharat Lead Summit 2027

## Folder Structure

```text
.
├── App.tsx                 # Root router, layout, and global effects
├── index.tsx               # React entry point
├── index.html              # HTML shell, metadata, and Tailwind CDN config
├── index.css               # Global styles and theme variables
├── constants.ts            # Summit metadata, tracks, agenda, speakers, and sponsors
├── pages/                  # Route-level page components
├── components/             # Shared UI and section components
├── public/                 # Static assets served at root (images/, favicon.ico, _headers, vesper/)
├── standalone-site/        # Standalone static HTML/CSS/JS version of the site
├── package.json            # Dependencies and npm scripts
├── wrangler.jsonc          # Cloudflare Workers static asset configuration
├── vite.config.ts          # Vite configuration
└── tsconfig.json           # TypeScript configuration
```

## Deployment

### Prerequisites

- Node.js & npm (`npm install`)
- Cloudflare Wrangler CLI (included in `devDependencies`; authenticate with `npx wrangler login`)

### Build & Preview

```bash
npm run dev             # Start local Vite dev server
npm run build           # Build production bundle to ./dist
npm run preview         # Preview ./dist with Vite
npm run preview:worker  # Build and preview locally via Wrangler
```

### Deploy to Cloudflare

Configured in `wrangler.jsonc` (`name: "bls2027"`, `assets.directory: "./dist"`, `not_found_handling: "single-page-application"`):

```bash
npm run deploy          # Build and deploy to Cloudflare Workers (wrangler deploy)
npm run deploy:pages    # Build and deploy ./dist to Cloudflare Pages (wrangler pages deploy dist)
```
