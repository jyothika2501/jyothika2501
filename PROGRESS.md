# Jyothika Bellamkonda Portfolio — Complete Progress & Context Document

> **Purpose:** This document contains EVERY detail needed for any agent or session to pick up work on this project instantly. Read this file first before making any changes.

---

## 🗂️ Project Location

```
~/Public/play-workspace/jyothika-portfolio/
```

## 🚀 Quick Commands

```bash
# Navigate to project
cd ~/Public/play-workspace/jyothika-portfolio

# Install dependencies (IMPORTANT: must use public registry, corporate npm is configured)
npm install --registry=https://registry.npmjs.org

# Run dev server
npm run dev          # → http://localhost:4321
npm run dev --host   # → exposes on network

# Build for production
npm run build        # → outputs to dist/

# Preview production build
npm run preview

# Deploy to Netlify (manual)
npx netlify deploy --prod --dir=dist
```

### ⚠️ Environment Gotchas
- **npm registry:** Machine has Amazon CodeArtifact as default registry (`~/.npmrc`). ALWAYS use `--registry=https://registry.npmjs.org` for installs.
- **Node version:** v18.20.7 — Astro shows engine warnings but works fine.
- **VPN:** Corporate VPN blocks localhost. Turn off VPN for local dev.
- **macOS permissions:** `~/Downloads/` is restricted. Files were copied to `~/Public/` for access.

---

## 👤 Owner Profile (Complete)

| Field | Value |
|-------|-------|
| **Full Name** | Jyothika Bellamkonda |
| **Role** | Full Stack Software Engineer |
| **Company** | Verizon India, Hyderabad |
| **Experience** | 3.5+ years (Jul 2022 — Present) |
| **Email** | bjyothika36@gmail.com |
| **Phone** | +91 9381616062 |
| **Location** | Hyderabad, Telangana |
| **LinkedIn** | https://www.linkedin.com/in/jyothika-bellamkonda |
| **GitHub** | https://github.com/jyothika2501 |
| **LeetCode** | https://leetcode.com/u/jyothika_2501/ |
| **HackerRank** | https://www.hackerrank.com/profile/bjyothika25 |
| **Hobbies** | Dancing, Singing, Problem Solving |
| **Education** | B.Tech CSE, JNTU Hyderabad (2018-2022, CGPA 8.70) |
| **Portfolio built by** | Her husband (Pavan Aditya — alias: adityams) |

### Career Timeline
| Period | Role | Company |
|--------|------|---------|
| Dec 2023 — Present | Engineer II - Software Development | Verizon India |
| Jul 2022 — Nov 2023 | Engineer I - Software Development | Verizon India |
| Jul 2018 — May 2022 | B.Tech CSE | JNTU Hyderabad |

### Key Impact Metrics (use for headlines)
- **$40,000** revenue recovered (billing defect root-cause fix)
- **400,000+** daily API requests (SubscriberInquiry microservice)
- **25,000+** smartwatch pairings (NumberShare provisioning)
- **200+** customer activations in launch month (Device Unlock Policy)
- **10%** login success rate increase (NSA Auth migration)
- **84% → 91.4%** test coverage improvement (SonarQube)
- **4** legacy APIs consolidated into 1

### Technical Skills
- **Languages:** Java, JavaScript, SQL, PL/SQL, TypeScript
- **Backend:** Spring Boot, Spring Reactive (WebFlux), Apache Camel
- **Frontend:** React.js, HTML5, CSS3
- **Databases:** Oracle DB, PostgreSQL
- **Cloud:** AWS (EC2, S3, Lambda)
- **Tools:** Git, Maven, Jira, Postman, SonarQube, Fortify, Kibana
- **Architecture:** Microservices, RESTful APIs, Event-Driven Architecture, MQ

### Certifications
| Title | Platform | Link |
|-------|----------|------|
| Java Programming Specialization | Coursera | https://www.coursera.org/account/accomplishments/specialization/4YOM24Z6OXGU |
| Software Development Specialization | Coursera | https://www.coursera.org/account/accomplishments/specialization/ZIQ4USY0WGK5 |
| Full Stack Development Certificate | Coursera | https://www.coursera.org/account/accomplishments/specialization/certificate/GMW9X2WXPJWA |
| Python (Basic) | HackerRank | https://www.hackerrank.com/certificates/4b2fa8be92ae |
| Problem Solving (Basic) | HackerRank | https://www.hackerrank.com/certificates/b615c617dcc0 |

### Achievements
- Spotlight Award (March 2023, Verizon — recognized by manager)
- TSEAMCET Rank 918 (2018, 100K+ candidates)
- Srinivasa Ramanujan Exam qualifier
- International Mathematics Olympiad qualifier
- Quality Champion — drove test coverage from 84% to 91.4%

### Work Experience — Detailed

**Engineer II (Dec 2023 — Present):**
1. Revenue Recovery: Fixed ACSS billing defect using Kibana log tracing → $40K recovered
2. Prepay Credit Escalation Portal: Full-stack React + Spring Boot, RBAC with Oracle EPS
3. 365-Day Device Unlock Policy: Java/Spring Boot/React policy engine → 200 activations
4. NSA Auth Migration: Advanced encryption + polling → 10% login success increase
5. E2E Encryption for ASC: Tokenized data model with EPS validation

**Engineer I (Jul 2022 — Nov 2023):**
1. SubscriberInquiry Microservice: Spring Reactive, consolidated 4 APIs → 400K+ daily requests
2. NumberShare Smartwatch Provisioning: Camel-based MQ, Oracle SQL → 25K+ pairings
3. DataPower → Apache Camel Migration: Middleware optimization, cost savings
4. Security Champion: Fortify remediation, SonarQube 84% → 91.4%

---

## 🎨 Design System

### Color Palette
| Name | Hex | Usage |
|------|-----|-------|
| base | `#1a1118` | Page background (dark wine) |
| surface | `#241c22` | Card backgrounds |
| elevated | `#2e2530` | Elevated elements, borders |
| accent | `#c9a87c` | Primary accent (rose gold) |
| accent-rose | `#d4838f` | Secondary accent (dusty rose) |
| accent-blush | `#e8b4b8` | Tertiary accent (soft blush) |
| cream | `#fdf6f0` | Primary text |
| muted | `#b8a9b0` | Secondary text |
| warm-white | `#faf5f2` | Bright text |
| verizon | `#cd040b` | Verizon brand red |

### Typography
| Role | Font | Weight | Usage |
|------|------|--------|-------|
| Body | Quicksand | 300-700 | All body text, nav, buttons |
| Headings | Cormorant Garamond | 400, 600, 700 | Section titles, hero name |
| Signature | Caveat | 400, 700 | Personal quotes, footer signature |

### Visual Direction
- **Theme:** Warm Bold Feminine — elegant but confident
- **Tone:** Dark wine base with rose gold/blush accents
- **Feel:** Like a woman's portfolio — soft, polished, not generic tech-bro dark mode
- **No photos** — uses animated SVG figurines instead
- **Figurine style:** Feminine developer character (long hair, earrings, blush, plant on desk)

---

## 🏗️ Architecture

### Tech Stack
| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | Astro 5.7 | Static site generator, zero JS by default |
| UI Islands | React 18 | Interactive components only (WebGL, typing) |
| Styling | Tailwind CSS 3.4 | Utility-first, tree-shaken |
| Animations | GSAP 3.12 + ScrollTrigger | Scroll reveals, tilt, magnetic buttons |
| Deployment | Netlify | Static hosting, custom domain |

### File Structure (Complete)
```
~/Public/play-workspace/jyothika-portfolio/
├── public/
│   └── favicon.svg                    ← JB monogram gradient favicon
├── src/
│   ├── layouts/
│   │   └── Layout.astro              ← Base HTML, SEO, cursor, loader, scroll progress
│   ├── pages/
│   │   ├── index.astro               ← Main page assembling all sections
│   │   └── 404.astro                 ← Custom 404 page
│   ├── components/
│   │   ├── Navbar.astro              ← Fixed nav, mobile menu, resume download
│   │   ├── Hero.astro                ← Name, typing effect, WebGL bg, CTAs
│   │   ├── GenerativeBg.tsx          ← React island — WebGL fragment shader (client:visible)
│   │   ├── TypingEffect.tsx          ← React island — AI typing animation (client:idle)
│   │   ├── DevFigurine.tsx           ← React island — Feminine SVG illustration (client:visible)
│   │   ├── About.astro              ← Bio, figurine, quick stats
│   │   ├── Skills.astro             ← 5 categories with progress bars
│   │   ├── Experience.astro         ← Timeline, Verizon branded, metrics
│   │   ├── Projects.astro           ← 6 project cards with 3D tilt
│   │   ├── Certifications.astro     ← 5 verified certs (Coursera + HackerRank)
│   │   ├── CodingProfiles.astro     ← GitHub, LeetCode, HackerRank
│   │   ├── Achievements.astro       ← Awards and milestones
│   │   ├── BeyondWork.astro         ← Hobbies (dancing, singing, puzzles)
│   │   ├── Education.astro          ← JNTU details
│   │   ├── Contact.astro            ← CTAs, footer
│   │   └── ScrollAnimations.astro   ← GSAP init, tilt, magnetic, reveals, lazy loading
│   └── styles/
│       └── global.css               ← Tailwind, cursor, grain, loader, utilities
├── astro.config.mjs                  ← Astro + React + Tailwind integrations
├── tailwind.config.mjs               ← Custom theme (colors, fonts, animations)
├── tsconfig.json                     ← TypeScript strict + React JSX
├── netlify.toml                      ← Build command, headers, caching
├── package.json                      ← Dependencies
├── PLANNING.md                       ← Architecture & update guide
└── README.md                         ← GitHub profile README (PavanAditya style)
```

### Section Order (as rendered on page)
1. **Navbar** (fixed, always visible)
2. **Hero** — Name, role, Verizon, typing effect, WebGL bg, CTAs
3. **About** — Bio, SVG figurine, quick stats (3.5yr, 400K, 6+ systems)
4. **Skills** — 5 categories with progress bars
5. **Experience** — Verizon timeline, 2 roles, metrics, highlight cards
6. **Projects** — 6 cards, 3D tilt, gradient glow
7. **Certifications** — 5 cert cards linking to verification
8. **Coding Profiles** — GitHub, LeetCode, HackerRank
9. **Achievements** — 4 cards (Spotlight, TSEAMCET, Olympiad, Quality)
10. **Beyond Work** — Dancing, Singing, Problem Solving + personal quote
11. **Education** — JNTU Hyderabad
12. **Contact** — Email, LinkedIn, Resume download, footer

### Interactions & Effects (Complete List)
| Effect | Implementation | Location |
|--------|---------------|----------|
| Custom cursor | Dot + ring with smooth lag follow | Layout.astro (script) |
| Cursor hover scale | Ring expands on interactive elements | Layout.astro (script) |
| Scroll progress bar | Gradient bar at top, scaleX on scroll | Layout.astro + global.css |
| Page load animation | JB monogram pulse, fades after 800ms | Layout.astro + global.css |
| Noise grain overlay | SVG feTurbulence, fixed, pointer-events:none | global.css (body::after) |
| GSAP scroll reveals | Fade up on enter viewport (all .reveal) | ScrollAnimations.astro |
| 3D tilt cards | Perspective transform on mousemove | ScrollAnimations.astro |
| Magnetic buttons | Pull toward cursor, elastic bounce | ScrollAnimations.astro |
| Timeline line draw | scaleY scrub on scroll | ScrollAnimations.astro |
| Skill bar animation | scaleX on scroll enter | ScrollAnimations.astro |
| AI typing effect | Cycles phrases, types/deletes | TypingEffect.tsx |
| WebGL generative bg | Cursor-reactive warm gradient mesh | GenerativeBg.tsx |
| Floating SVG figurine | translateY sine wave animation | DevFigurine.tsx |
| Floating decorative dots | CSS animation (float keyframe) | global.css |
| Section dividers | Gradient fade lines | global.css (.section-divider) |
| Stagger children | Cascading reveal with delays | global.css + ScrollAnimations |
| Hover glow | Blurred gradient pseudo-element | global.css (.hover-glow) |
| Smooth anchor scroll | scrollIntoView on click | ScrollAnimations.astro |
| Lazy loading | IntersectionObserver + client:visible/idle | ScrollAnimations + Hero/About |

### Lazy Loading Strategy
| Component | Hydration | Reason |
|-----------|-----------|--------|
| GenerativeBg.tsx | `client:visible` | Heavy WebGL, only needed when hero visible |
| TypingEffect.tsx | `client:idle` | Non-critical, loads after main thread free |
| DevFigurine.tsx | `client:visible` | Only needed when About section scrolls in |
| All other sections | Static HTML | No JS needed, rendered at build time |
| Offscreen elements | IntersectionObserver (200px rootMargin) | Preloads just before entering viewport |

---

## 📝 How to Make Common Updates

### Change hero tagline or name
Edit: `src/components/Hero.astro`
- Name is in the `<h1>` tag (font-serif)
- Role line mentions Verizon
- Typing phrases are in `src/components/TypingEffect.tsx` → `phrases` array

### Add a new project
Edit: `src/components/Projects.astro`
Add to the `projects` array at the top:
```js
{
  title: "Project Name",
  description: "What it does, why it matters, technical approach.",
  tech: ["Tech1", "Tech2", "Tech3"],
  metric: "Key number or achievement",
  impact: "Business impact statement",
  gradient: "from-accent/10 to-accent-rose/5",  // pick from existing gradients
}
```

### Add a new work experience / role
Edit: `src/components/Experience.astro`
Add to the `experiences` array. Each entry needs:
- role, company, location, period, summary
- metrics: array of { value, label }
- highlights: array of { title, detail }

### Add a new certification
Edit: `src/components/Certifications.astro`
Add to the `certifications` array:
```js
{
  title: "Cert Name",
  issuer: "Platform",
  icon: "🎓",  // or "💻"
  link: "https://...",
  color: "accent",  // accent | accent-rose | accent-blush
}
```

### Change colors
1. Edit `tailwind.config.mjs` → `theme.extend.colors`
2. Update CSS variables in `src/styles/global.css` (cursor colors, gradients)
3. Update WebGL shader palette in `src/components/GenerativeBg.tsx` (palette function)

### Add a new section
1. Create `src/components/NewSection.astro`
2. Import and place it in `src/pages/index.astro` (order matters)
3. Add nav link in `src/components/Navbar.astro` → `links` array
4. Add `reveal` class to elements for scroll animation

### Change fonts
1. Update Google Fonts import in `src/styles/global.css` (first line)
2. Update `tailwind.config.mjs` → `theme.extend.fontFamily`
3. Current: Quicksand (body), Cormorant Garamond (headings), Caveat (signature)

### Add resume PDF for download
Place file at: `public/Jyothika_Bellamkonda_Resume.pdf`
The download buttons already link to this path.

### Deploy to Netlify
Option A (recommended): Connect git repo → auto-deploys on push
Option B (manual): `npx netlify deploy --prod --dir=dist`
The `netlify.toml` handles build config, headers, and caching.

---

## 🔧 Dependencies

| Package | Version | Purpose | Bundle Impact |
|---------|---------|---------|---------------|
| astro | ^5.7.0 | Static site generator | Build-time only |
| @astrojs/react | ^4.2.0 | React island support | ~2KB loader |
| @astrojs/tailwind | ^6.0.2 | Tailwind integration | Build-time only |
| react | ^18.3.1 | Interactive components | ~45KB (islands only) |
| react-dom | ^18.3.1 | React DOM renderer | Included with react |
| gsap | ^3.12.5 | Scroll animations | ~45KB |
| tailwindcss | ^3.4.17 | Utility CSS | Build-time (tree-shaken) |
| lottie-react | ^2.4.0 | Installed but unused (replaced with SVG) | 0KB (not imported) |
| @lottiefiles/dotlottie-react | ^0.12.0 | Installed but unused | 0KB (not imported) |

### Can be removed (unused):
- `lottie-react` — replaced with inline SVG DevFigurine
- `@lottiefiles/dotlottie-react` — replaced with inline SVG DevFigurine

---

## 📊 Performance Profile

| Metric | Value |
|--------|-------|
| Total dist size | ~384KB (before gzip) |
| Transferred (gzipped) | ~120KB estimated |
| HTML | ~65KB |
| CSS | ~22KB |
| JS (total) | ~260KB raw / ~95KB gzipped |
| React runtime | 133KB raw / ~44KB gzipped |
| GSAP + ScrollTrigger | 45KB raw / ~19KB gzipped |
| First paint | Near-instant (static HTML) |
| Pages | 2 (index + 404) |

### SEO Features
- ✅ JSON-LD structured data (Person schema)
- ✅ Open Graph + Twitter Card meta tags
- ✅ Canonical URL
- ✅ Meta description, author, robots
- ✅ Semantic HTML (main, section, nav, headings hierarchy)
- ✅ Skip-to-content link (accessibility)
- ✅ aria-hidden on decorative elements
- ✅ aria-label on interactive elements
- ✅ Font preconnects
- ✅ Passive scroll listeners
- ✅ Custom 404 page

---

## 📅 Version History

### v1 (May 6, 2026 — Initial Build)
- Astro + React + Tailwind scaffold
- All core sections built
- GSAP ScrollTrigger animations
- WebGL generative background
- Custom cursor
- Netlify config
- Original colors: navy/amber/coral (too vibrant, too "tech bro")

### v2 (May 6, 2026 — Major Overhaul)
- Color palette → warm feminine (rose gold, blush, wine)
- Font → Playfair Display + Inter
- Hero rewritten: name prominent, Verizon branded, AI typing effect
- About: richer bio, personality, human voice
- Skills: value-framed → progress bars with categories
- Experience: deeply detailed, Verizon branded, metric cards
- Projects: richer descriptions, impact statements
- Added: BeyondWork section (dancing, singing)
- Added: AI typing effect (client-side, no backend)
- Interactions: magnetic buttons, smooth cursor follow, elastic tilt
- SEO: structured data, OG tags, accessibility
- DevFigurine SVG replaced broken Lottie CDN

### v3 (May 7, 2026 — Enhancements)
- Font → Nunito (body) + Cormorant Garamond italic (headings) + Dancing Script (signature)
- DevFigurine: fully animated (blinking eyes, typing hands, animated code lines, coffee steam, sparkles)
- Favicon: JB monogram with rose gold gradient
- Added: Certifications section (3 Coursera + 2 HackerRank)
- Added: Coding Profiles section (GitHub, LeetCode, HackerRank)
- Added: Page load animation (spinning rings + JB + "Loading portfolio")
- Added: Dark/Light theme toggle (persists in localStorage)
- Added: 404 page
- Added: More CSS animations (stagger, hover-glow, loader spin)
- Added: Lazy loading (client:visible, client:idle, IntersectionObserver)
- Added: Italic styling on headings for feminine touch
- Resume PDF placed in `public/assets/Jyothika_Bellamkonda_Resume.pdf`
- README.md: GitHub profile README in PavanAditya style
- Moved project to ~/Public/play-workspace/jyothika-portfolio/
- **STATUS: READY FOR DEPLOYMENT**

---

## 🎯 Pending / Future Ideas

| Idea | Priority | Notes |
|------|----------|-------|
| Testimonials section | High | Need quotes from colleagues/manager |
| Blog/Writing section | Medium | If she writes on Medium/Dev.to |
| GitHub activity graph embed | Low | Could add to CodingProfiles |
| Project detail pages (View Transitions) | Medium | Individual project pages with shared element transitions |
| Custom domain DNS setup | Required | Point domain to Netlify |
| Analytics | Optional | Netlify Analytics (built-in, no code) |
| OG image | Nice to have | Social share preview image |

---

## 🚢 Deployment Guide (GitHub + Netlify)

### Step 1: Push to GitHub

```bash
cd ~/Public/play-workspace/jyothika-portfolio

# Initialize git
git init
git add .
git commit -m "Initial commit: Jyothika's portfolio website"

# Create repo on GitHub (using gh CLI or manually)
# Option A: GitHub CLI
gh repo create jyothika-portfolio --public --source=. --push

# Option B: Manual
# 1. Create repo at https://github.com/new (name: jyothika-portfolio)
# 2. Then:
git remote add origin https://github.com/YOUR_USERNAME/jyothika-portfolio.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Netlify

**Option A: Connect GitHub repo (recommended — auto-deploys on push)**
1. Go to https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Select GitHub → authorize → choose `jyothika-portfolio` repo
4. Build settings (auto-detected from `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: Set to 18 in environment variables (`NODE_VERSION=18`)
5. Click "Deploy site"
6. Wait for build to complete (~2 minutes)

**Option B: Manual deploy (one-time)**
```bash
cd ~/Public/play-workspace/jyothika-portfolio
npm run build
npx netlify-cli deploy --prod --dir=dist
```

### Step 3: Custom Domain

1. In Netlify dashboard → Site settings → Domain management
2. Click "Add custom domain"
3. Enter your domain (e.g., `jyothikabellamkonda.com`)
4. Update DNS records at your domain registrar:
   - **Option A (recommended):** Set nameservers to Netlify's:
     - `dns1.p06.nsone.net`
     - `dns2.p06.nsone.net`
     - `dns3.p06.nsone.net`
     - `dns4.p06.nsone.net`
   - **Option B:** Add DNS records:
     - A record: `@` → `75.2.60.5`
     - CNAME: `www` → `YOUR-SITE.netlify.app`
5. Enable HTTPS (automatic via Let's Encrypt)
6. Wait for DNS propagation (5 min to 48 hours)

### Step 4: Environment Variables (if needed)

In Netlify dashboard → Site settings → Environment variables:
- `NODE_VERSION` = `18` (ensures correct Node.js version)

### Netlify Config (already in repo)

The `netlify.toml` file handles:
- Build command and publish directory
- Security headers (X-Frame-Options, X-Content-Type-Options)
- Cache headers for static assets (1 year for JS/CSS)

### Continuous Deployment

Once GitHub is connected to Netlify:
- Every `git push` to `main` triggers a new build
- Preview deploys are created for pull requests
- Build takes ~2 minutes

---

## 🧠 Design Decisions & Rationale

1. **Why Astro over React SPA?** — Portfolio is 95% static. Astro ships zero JS for static content, only hydrates interactive islands. Result: near-instant first paint, perfect SEO.

2. **Why no Lottie?** — External CDN URLs were returning 403. Inline SVG is zero-dependency, instant load, matches theme colors exactly, and is fully customizable.

3. **Why GSAP over CSS animations?** — Cross-browser consistency, ScrollTrigger for scroll-linked animations, elastic easing for magnetic buttons. Worth the 45KB.

4. **Why WebGL for hero?** — Creates unique visual every visit, responds to cursor in real-time. Only ~2.5KB of shader code. Lazy-loaded so doesn't block first paint.

5. **Why no photos?** — Client preference. Animated SVG figurine adds personality without requiring a professional headshot.

6. **Why Quicksand + Cormorant Garamond?** — Quicksand is rounded/soft (feminine body text). Cormorant Garamond is elegant serif (sophisticated headings). Together they feel polished and personal, not generic.

7. **Why client:visible/idle?** — Reduces initial JS payload. WebGL and typing effect aren't needed until user sees them.

---

## 🔑 Key Context for Any Agent

- This is a **wife's portfolio** built by her husband. Tone should be warm, personal, slightly proud.
- She works at **Verizon** — this should be prominently branded (red color, mentioned in hero).
- The site should feel **2026 modern**, not 2018 parallax-heavy.
- **No backend** — everything is static/client-side.
- **No photos** — use animated figurines.
- The **AI element** is the typing effect + generative WebGL background (both client-side).
- Resume source PDF is at `~/Public/Jyothika Bellamkonda Resume.pdf`.
- The husband's GitHub style reference: https://github.com/PavanAditya/PavanAditya/blob/master/README.md
