# Portfolio Technical Spec

## Stack
- **Framework:** Next.js 16, App Router
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4, configured in `src/app/globals.css`
- **Font:** Archivo (variable), through `next/font/google`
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
│   ├── layout.tsx                    # Metadata, font, JSON-LD
│   ├── page.tsx                      # Skip link and the four sections
│   ├── globals.css                   # Colours, spacing and shared text styles
│   ├── opengraph-image.jpg           # Sharing image, 1200x630
│   ├── opengraph-image.alt.txt       # Its alt text
│   └── api/linkedin-cover/route.tsx  # LinkedIn cover image
├── components/
│   ├── sections/                     # hero, what-i-do, journey, contact
│   └── ui/external-link.tsx          # Link that opens a new tab and says so
└── lib/
    ├── constants.ts                  # SITE, COMPANY, SOCIAL
    └── utils.ts                      # cn()
```
Import `SITE`, `COMPANY` and `SOCIAL` instead of repeating names, addresses and URLs.

## Page
1. **Hero** (navy): navigation, full name as the only `<h1>`, role with a link to Sadeem, portrait at full height.
2. **What I do** (pale): what Sadeem builds, then three responsibilities.
3. **My journey** (blue): two short passages, then the Sadeem years in large text. Not a table of dates.
4. **Contact** (navy): what to write about, the email, the CV and LinkedIn.

All components are Server Components. The page is static and has no animation.

## Sharing image
`opengraph-image.jpg` is a static file, so update it by hand when the name, role or portrait changes.

## SEO and AEO
- Title of 60 characters or less, description of 155 or less, and a canonical URL.
- JSON-LD graph in `layout.tsx`: `WebSite`, `ProfilePage` and `Person`. It must match what the page says.
- The description is in the third person so that it reads correctly when quoted.
- `sitemap.ts` lists the single page. `robots.ts` allows everything.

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
  return 301 https://$host$request_uri;
}

server {
  listen 443 ssl;
  server_name mohamedelaminemeghni.com www.mohamedelaminemeghni.com;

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
- SSL via Certbot (`certbot --nginx -d mohamedelaminemeghni.com`)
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
