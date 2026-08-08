# Universal Cooling Industries — Website

## What's included

- Project foundation: `package.json`, `tsconfig.json`, `tailwind.config.ts`,
  `next.config.js`, `.gitignore`
- Central company data: `lib/company.ts`, `lib/products.ts`,
  `lib/services.ts`, `lib/gallery.ts`, `lib/projects.ts`
- Shared components: `Navbar`, `Footer`, `Hero`, `SectionHeading`,
  `CTASection`, `WhatsAppButton`, `ProductCard`, `ServiceCard`,
  `GalleryCard`, `ProjectCard`, `ContactForm`
- All pages: Home, About, Products, Projects, Gallery, Contact — each
  with its own SEO metadata
- `/api/contact` route that emails enquiries via Nodemailer (Gmail App
  Password) instead of just opening the visitor's mail client
- Floating WhatsApp button, sticky navbar with mobile menu, dark navy /
  orange industrial branding throughout

This has NOT been run through `npm install` / `npm run build` in this
environment (no network access here) — you must do that yourself before
treating it as production-ready. See "Testing" below.

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Copy the env template and fill in a real Gmail App Password (not your
   normal Gmail password):
   ```
   cp .env.local.example .env.local
   ```
3. Add real photos under `public/images/...` — the code currently
   references file paths (e.g. `/images/hero/hero-cooling-tower.jpg`)
   that don't exist yet as actual image files. Swap in the company's
   real logo, hero image, product photos, and gallery photos.
4. Run locally:
   ```
   npm run dev
   ```
5. Before deploying, run a production build and fix any errors:
   ```
   npm run build
   ```

## Testing (do this before deploying)

1. `npm install`
2. `npm run dev` — click through every page, the mobile menu, the
   floating WhatsApp button, and submit the contact form (it will fail
   to send until `.env.local` has a real Gmail App Password, but the
   validation and error state should work)
3. `npm run build` — fix any TypeScript or lint errors before deploying
4. Check `git status` before committing — confirm `.env.local`,
   `node_modules`, and `.next` are NOT listed

## Still to do

- Swap the on-brand placeholder images (navy/orange, labeled) in
  `public/images/...` for real company photos — they're only there so
  the site renders correctly until real photos arrive. Same filenames,
  same folders — just replace the files and nothing else needs to change.
- Add real project entries to `lib/projects.ts` once the company
  supplies verified project details (client, location, description) —
  it's intentionally empty right now
- Confirm the "poltudate cooling towers" product name with the company
  before adding it anywhere
- Set up `EMAIL_USER` / `EMAIL_PASS` in Vercel's environment variables
  for production

## Pushing to GitHub

This folder already has a local git repo with milestone commits. To
push it:

```
git remote add origin <your-github-repo-url>
git branch -M main
git status          # confirm .env.local / node_modules are NOT listed
git push -u origin main
```

## Deploying to Vercel

1. Import the GitHub repo in Vercel.
2. In Vercel's project settings → Environment Variables, add:
   - `EMAIL_USER`
   - `EMAIL_PASS` (Gmail App Password, not your normal password)
   - `NEXT_PUBLIC_SITE_URL` (your real production domain, once known)
3. Deploy. Vercel runs `npm run build` automatically — check the build
   log for errors before considering it live.
4. Connect your custom domain once ready (the site doesn't hard-code
   any temporary deployment URL).

## Important notes

- The "poltudate cooling towers" product is intentionally **not**
  included anywhere — its name is unconfirmed. Do not add it until the
  company verifies the correct spelling.
- No statistics, certifications, years of experience, client names, or
  project details have been invented anywhere in this codebase — only
  the verified facts from the spec are used.
