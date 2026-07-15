# vishal.dev

A high-performance, accessible personal portfolio for Vishal Vishwakarma, built with Next.js App Router, TypeScript, Tailwind CSS v4, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Architecture

- `app/` — routes, metadata, sitemap, and global styles
- `components/` — shared navigation, footer, theme control, and motion primitive
- `lib/site-data.ts` — centralised editable portfolio content

## Before deployment

1. Update `https://vishal.dev` in metadata, `robots.ts`, and `sitemap.ts` if using another domain.
2. Replace the VV monogram with an authentic portrait if desired.
3. Replace project summaries with resume-verified project details and connect live URLs.
4. Connect the contact form to Resend, EmailJS, or a server action; the current form intentionally does not transmit data.
5. Run `npm run build` before deploying to Vercel.
