# besegem

This is a [Next.js](https://nextjs.org) project bootstrapped with [v0](https://v0.app).

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Every merge to `main` will automatically deploy.

[Continue working on v0 →](https://v0.app/chat/projects/prj_hQiyXo8RqBb3KIj4Jrw4e8if8Cgb)

## Deploy to Cloudflare Pages (static export)

This site is fully static and deploys to Cloudflare Pages from the
`out/` directory. The migration from Vercel (2026-12-09) changed:

- `next.config.mjs`: `output: 'export'` + `trailingSlash: true`
  (trailing slash is required so the six blog routes ending in `.html`
  export as `<name>.html/index.html` instead of unservable
  `<name>.html.html` files) and `images.unoptimized: true`
  (next/image optimization needs a server).
- `app/sitemap.ts`, `app/robots.ts`: added `export const dynamic =
  'force-static'` (required by static export).
- `public/_redirects`: the old `/blog/aquarium-mesh-cover-pros-cons`
  → `.html` 301 (was a next.config redirect).
- `public/_headers`: the security headers (were next.config headers).

Dashboard setup (Cloudflare → Workers & Pages → Create → Pages →
Connect to Git → select this repo):

- Framework preset: **Next.js (Static HTML Export)**
- Build command:
  `npx -y pnpm@12.3.4 install --frozen-lockfile && npx -y pnpm@12.3.4 build`
- Output directory: `out`
- Environment variable: `NODE_VERSION=22`
- Then add the custom domain `www.besegem.com` and update DNS.
  Keep the Vercel deployment until the Cloudflare one is verified,
  then pause Vercel auto-deploy so the two don't drift.

CLI alternative (after `npx wrangler login`):

```bash
npx -y pnpm@12.3.4 install --frozen-lockfile
npx -y pnpm@12.3.4 build
npx wrangler pages deploy out --project-name besegem
```

Known limitation: `@vercel/analytics` (page views + the Amazon
outbound click tracker) only collects data on Vercel. After moving to
Cloudflare it renders but its requests 404 and no events are recorded.
Swap the tracker to Cloudflare Web Analytics (free) if click data is
needed.

Note: if you keep editing in v0, re-check `next.config.mjs` after
each v0 change — v0 may overwrite the export settings.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.
