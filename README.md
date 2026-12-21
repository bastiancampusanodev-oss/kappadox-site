# KappaDox SpA — sitio web

Sitio de **https://kappadox.com**, en español.

## Stack

- Next.js 15
- React 19
- Tailwind CSS 3
- No external image assets
- No external font dependency
- Vercel-ready

## Contact routes

- Email: `contacto@kappadox.com`
- WhatsApp: `+56 9 6535 1547`

Both are defined in `lib/site.js`.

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
git commit -m "describe your change"
git push origin main
```

## Páginas

- `/`: portada que dirige a cada público
- `/sector-publico`: instituciones públicas y Mercado Público
- `/empresas`: mercado privado

Los datos de la empresa y los enlaces de contacto están en `lib/site.js`.
