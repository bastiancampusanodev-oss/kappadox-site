# Kappadox — Landing page

Minimal, dark, red-neon landing page for **kappadox.com**.

## Stack

- Next.js
- React
- Tailwind CSS
- No external image assets
- No external font dependency
- Ready for Vercel

## Run locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Production build

```bash
npm run build
npm start
```

## Before deploying

The site currently uses:

```text
hello@kappadox.com
```

for the contact CTA.

Once Google Workspace is configured, that address can remain as-is.

When you have a booking link (Google Calendar / Calendly / etc.), replace one of the CTA `mailto:` links in:

```text
app/page.js
```

with the booking URL.

## Deploy to Vercel

After creating the GitHub repository:

```bash
git init
git add .
git commit -m "Initial Kappadox landing"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

Then import the repository in Vercel and attach:

```text
kappadox.com
www.kappadox.com
```

## Design direction

- Black / near-black background
- Neon red accent
- Minimal and technical
- Strong typography
- No fake testimonials
- No fake client logos
- Trust message based on proof-before-major-payment
- “Built in Chile · Working globally”

## Content structure

1. Hero
2. What we build
3. How it works
4. Proof / 50-50 trust model
5. Why Kappadox
6. Contact CTA
