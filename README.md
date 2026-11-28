# BaraLink Technologies: website

Marketing site for BaraLink Technologies SARL (Conakry). Next.js 16 (App Router), TypeScript strict, Tailwind CSS 4, shadcn/ui (Base UI), next-intl (FR default / EN), motion, react-hook-form + zod.

## Run

```bash
corepack enable pnpm   # once, if pnpm is missing
pnpm install
pnpm dev               # http://localhost:3000 → /fr
pnpm typecheck && pnpm lint && pnpm build
```

## Where things live

| What                      | Where                                                                |
| ------------------------- | -------------------------------------------------------------------- |
| Copy (FR/EN)              | `messages/fr.json`, `messages/en.json`                               |
| Contacts, domain, socials | `lib/site.ts` (`NEXT_PUBLIC_SITE_URL` overrides the domain)          |
| Brand tokens              | `app/globals.css` (add `dark` class to a section for the dark theme) |
| Logo                      | `components/brand/Logo.tsx`                                          |
| Icons                     | `components/brand/ServiceIcon.tsx`                                   |
| Images                    | `public/images/*` (drop real files with the same names)              |
| Contact form action       | `app/[locale]/contact/actions.ts` (sending is stubbed)               |

`pnpm placeholders` regenerates missing placeholder images (never overwrites existing files).
