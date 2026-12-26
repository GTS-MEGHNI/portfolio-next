# Portfolio Technical Spec

## Stack
- **Framework:** Next.js 16, App Router
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4, configured in `src/app/globals.css`
- **Fonts:** Archivo, and Noto Kufi Arabic on the Arabic page, through `next/font/google`
- **Package manager:** Bun

## Content rules
- The site presents Mohamed El Amine Meghni, always by full name, as Technical Director at Sadeem Informatique. No broader title.
- First person ("I", never "we"). Plain words a client understands. No slogans.
- No job-seeking wording such as "open to remote roles".
- No open source section, GitHub link, Watchtower or Slack on the site. The CV may link to GitHub.
- The site shows the Sadeem email. The CV shows the personal email. The phone number is not published.
- Every fact must come from the CV or from the owner.

## File structure
```
src/
├── app/
│   ├── (en)/                         # English, at /
│   │   ├── layout.tsx                # Root layout and metadata for this language
│   │   ├── page.tsx
│   │   ├── not-found.tsx
│   │   ├── [...slug]/page.tsx        # Sends unknown addresses to not-found.tsx
│   │   └── opengraph-image.jpg       # Sharing image, 1200x630, with its alt text beside it
│   ├── (fr)/fr/                      # French, at /fr: same files
│   ├── (ar)/ar/                      # Arabic, at /ar: same files
│   ├── globals.css                   # Colours, spacing, shared text styles, Arabic rules
│   ├── robots.ts, sitemap.ts
│   └── api/linkedin-cover/route.tsx  # LinkedIn cover image
├── components/
│   ├── site-document.tsx             # <html>, fonts and JSON-LD
│   ├── home-page.tsx                 # Skip link and the four sections
│   ├── not-found-page.tsx
│   ├── sections/                     # hero, what-i-do, journey, contact
│   └── ui/external-link.tsx          # Link that opens a new tab and says so
└── lib/
    ├── content.tsx                   # All the text, in the three languages
    ├── locales.ts                    # Language names, paths, direction, hreflang
    ├── metadata.ts                   # Page metadata for a language
    ├── constants.ts                  # SITE, COMPANY, SOCIAL
    └── utils.ts                      # cn()
```
Import `SITE`, `COMPANY` and `SOCIAL` instead of repeating names, addresses and URLs.

## Languages
- English is the default, at `/`. French is at `/fr` and Arabic at `/ar`, which reads right to left.
- Change a sentence in all three languages at once, in `src/lib/content.tsx`. TypeScript reports a missing text.
- Visitors are not redirected by browser language. They use the links at the top of the page.
- Use logical classes (`ms-`, `start-`) so that the layout mirrors in Arabic.
- The CV is in English only, and the French and Arabic links say so.

## Page
1. **Hero** (navy): navigation, a greeting, full name as the only `<h1>`, role with a link to Sadeem and one sentence on what I do, a button to the contact section, a link to download the CV, portrait at full height. Text and portrait each take half the width from 768px, and stack below that.
2. **What I do** (white): what Sadeem builds, then a grid of six cells: a contact prompt and five responsibilities: the technical department, requirements, architecture, the team, production.
3. **My journey** (white, like the section above): a story in four chapters of two or three short paragraphs, each title leading to the next: research, first clients, joining Sadeem, today. Not a table of dates.
4. **Contact** (navy): what to write about, the email, the CV and LinkedIn.

All components are Server Components. The page is static and has no animation.

## Sharing image
Each language has its own static `opengraph-image.jpg`. Update all three by hand when the name, role or portrait changes.

## SEO and AEO
- Title of 60 characters or less, description of 155 or less, and a canonical URL.
- JSON-LD graph in `site-document.tsx`: `WebSite`, `ProfilePage` and `Person`. It must match what the page says.
- The description is in the third person so that it reads correctly when quoted.
- `sitemap.ts` lists the three pages and marks them as translations of each other. `robots.ts` allows everything.

## Accessibility
- WCAG 2.1 AA: text contrast of at least 4.5:1, touch targets of at least 44px, visible focus.
- One `<h1>`, no skipped heading levels, labelled sections, a skip link.
- Smooth scrolling is turned off under `prefers-reduced-motion`.

## Deployment (VPS · Docker · Standalone)

### `next.config.ts`
`output: "standalone"` is already set — correct for Docker deployment.

### `Dockerfile`
```dockerfile
FROM oven/bun:1 AS deps
WORKDIR /app
COPY package.json bun.lockb ./
RUN bun install --frozen-lockfile

FROM oven/bun:1 AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN bun run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["node", "server.js"]
```
- Builder uses Bun (fast installs + build), runner uses Node (standalone output is Node-based)
- Multi-stage keeps the final image lean

### `docker-compose.yml`
```yaml
services:
  portfolio:
    build: .
    container_name: portfolio
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - HOSTNAME=0.0.0.0
```

### Nginx (reverse proxy on VPS)
```nginx
server {
  listen 80;
  server_name mohamedelaminemeghni.com www.mohamedelaminemeghni.com;
  return 301 https://mohamedelaminemeghni.com$request_uri;
}

server {
  listen 443 ssl;
  server_name www.mohamedelaminemeghni.com;

  ssl_certificate     /etc/letsencrypt/live/mohamedelaminemeghni.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/mohamedelaminemeghni.com/privkey.pem;

  return 301 https://mohamedelaminemeghni.com$request_uri;
}

server {
  listen 443 ssl;
  server_name mohamedelaminemeghni.com;

  ssl_certificate     /etc/letsencrypt/live/mohamedelaminemeghni.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/mohamedelaminemeghni.com/privkey.pem;

  location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```
- SSL via Certbot (one certificate for both the bare domain and `www`)
- www redirect to non-www (matches `SITE.url`)

### `.dockerignore`
```
node_modules
.next
.git
*.md
.env*
```

### CI/CD (GitHub Actions → VPS)
```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to VPS
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.VPS_HOST }}
          username: ${{ secrets.VPS_USER }}
          key: ${{ secrets.VPS_SSH_KEY }}
          script: |
            cd /srv/portfolio
            git pull origin main
            docker compose build --no-cache
            docker compose up -d
```
- Secrets: `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY` — set in GitHub repo settings
- Push to `main` → auto deploys to VPS in minutes
```
