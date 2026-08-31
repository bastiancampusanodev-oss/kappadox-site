# Kappadox — landing page

Minimal production landing page for **https://kappadox.com**.

## Stack

- Next.js 15
- React 19
- Tailwind CSS 3
- No external image assets
- No external font dependency
- Vercel-ready

## Contact routes

- Email: `hello@kappadox.com`
- WhatsApp: `+56 9 6535 1547`

Both are wired directly into the landing page CTAs.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Deploy

The repository is connected to Vercel. Push to `main` and Vercel will deploy automatically.

```bash
git add .
git commit -m "refactor: simplify Kappadox landing and add contact CTAs"
git push origin main
```

## Page structure

1. Clear value proposition
2. What Kappadox does
3. How Kappadox works
4. WhatsApp + email contact
