# Concept House Solutions website (Next.js)

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

- Content (services, solutions, industries, contact details): `lib/data.mjs`
- Page templates: `lib/site.mjs`
- SEO (metadata, structured data): `lib/seo.mjs`, `app/sitemap.js`, `app/robots.js`
- Styles: `app/globals.css`. Animations and interactions: `public/assets/main.js`
- Set the live domain in `.env.local` as `NEXT_PUBLIC_SITE_URL` (see `.env.example`)
