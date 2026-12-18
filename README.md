# Saaral Studio

Next.js 15 (App Router), TypeScript, Tailwind CSS, Supabase.

## Run
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. In Supabase, run `supabase/schema.sql` (SQL editor). Change the owner email in the last policy.
4. In Supabase Auth settings, add `http://localhost:3000/auth/callback` and your production URL as redirect URLs.
5. `npm run dev`

## Content
Portfolio and testimonials load from Supabase, with sample content as fallback. Upload photos to a public Storage bucket and paste URLs into `works.image_url`. Replace `public/images/hero.svg` with a real photo.

## Performance and SEO
Pages are statically cached (ISR, 1 hour). Fonts via next/font, images via next/image (AVIF/WebP, responsive sizes, hero preloaded). Includes metadata, canonical URLs, Open Graph, JSON-LD, sitemap.xml and robots.txt.

## AI
`/api/ai/draft` runs server-side only, so the API key never reaches the browser. It has input limits and a basic rate limit; use Upstash or Vercel KV for the limiter in production.
