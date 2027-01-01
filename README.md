# Nguyễn Kim An — Portfolio

## Run locally

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev     # http://localhost:3000
```

## Build and deploy

```bash
npm run build   # output in dist/
```

Set `SITE_URL` (the public address, e.g. `https://your-domain.com`) in `.env.local` or in the host's
environment variables before building. Without it, social link previews get a relative image path and
no canonical links or `sitemap.xml` are generated.

The build writes one HTML file per route. Configure the host to fall back to `index.html` for any
other path.
