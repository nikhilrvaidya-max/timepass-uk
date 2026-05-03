# Timepass.uk

A deploy-ready React/Vite mini-games website for Timepass.uk.

## Local setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production output will be in the `dist` folder.

## Deploy on Vercel

1. Upload this folder to GitHub.
2. Go to Vercel.
3. Import the GitHub repository.
4. Use these settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
5. Add your custom domain: `timepass.uk`
6. In GoDaddy DNS, add:
   - A record: `@` → `76.76.21.21`
   - CNAME record: `www` → `cname.vercel-dns.com`

## Deploy on Netlify

1. Go to Netlify.
2. Add new site.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add custom domain: `timepass.uk`

## Notes

This project uses inline SVG/emoji graphics, so it does not depend on external image URLs.
