# Jyothika Bellamkonda — Portfolio Website

## Quick Reference

- **Project:** ~/Public/jyothika-portfolio
- **Stack:** Astro 5 + React islands + Tailwind CSS + GSAP ScrollTrigger
- **Dev:** `npm run dev` (port 4321)
- **Build:** `npm run build` → outputs to `dist/`
- **Deploy:** Netlify (auto-detects from `netlify.toml`)
- **Registry:** Use `--registry=https://registry.npmjs.org` for npm installs (corporate registry override)

---

## Owner Profile

**Name:** Jyothika Bellamkonda  
**Role:** Full Stack Software Engineer at Verizon India, Hyderabad  
**Experience:** 3.5+ years (Jul 2022 — Present)  
**Core Stack:** Java, Spring Boot, Spring Reactive (WebFlux), React, Oracle DB, PostgreSQL, AWS  
**Education:** B.Tech CSE, JNTU Hyderabad (2018-2022, CGPA 8.70)  
**LinkedIn:** https://www.linkedin.com/in/jyothika-bellamkonda  
**Email:** bjyothika36@gmail.com  
**Hobbies:** Dancing, Singing, Problem Solving  

### Key Metrics (for headlines/impact statements)
- $40,000 revenue recovered (billing defect fix)
- 400,000+ daily API requests (SubscriberInquiry microservice)
- 25,000+ smartwatch pairings (NumberShare)
- 200+ customer activations (Device Unlock Policy)
- 10% login success rate increase (NSA Auth migration)
- 84% → 91.4% test coverage improvement
- 4 legacy APIs consolidated into 1

### Career Timeline
| Period | Role | Company |
|--------|------|---------|
| Dec 2023 — Present | Engineer II - Software Development | Verizon India |
| Jul 2022 — Nov 2023 | Engineer I - Software Development | Verizon India |
| Jul 2018 — May 2022 | B.Tech CSE | JNTU Hyderabad |

### Achievements
- Spotlight Award (March 2023, Verizon)
- TSEAMCET Rank 918 (2018, 100K+ candidates)
- Srinivasa Ramanujan Exam & International Mathematics Olympiad qualifier

---

## Design Decisions

### Visual Direction: Warm Bold Feminine
- **Base:** Dark wine (#1a1118)
- **Surface:** (#241c22)
- **Elevated:** (#2e2530)
- **Accent (primary):** Rose gold (#c9a87c)
- **Accent rose:** Dusty rose (#d4838f)
- **Accent blush:** Soft blush (#e8b4b8)
- **Text:** Cream (#fdf6f0)
- **Muted:** (#b8a9b0)
- **Verizon red:** (#cd040b)

### Typography
- **Headings:** Playfair Display (serif, elegant)
- **Body:** Inter (clean, readable)
- **Signature/personal:** Caveat (handwritten feel)

### Interactions & Effects
1. **Custom cursor** — Rose gold dot + ring with smooth lag follow, scales on hover
2. **Scroll progress bar** — Gradient (rose gold → dusty rose → blush) at top
3. **Magnetic buttons** — Pull toward cursor on hover, elastic bounce on leave
4. **3D tilt cards** — Perspective transform on mouse position, elastic reset
5. **WebGL generative background** — Cursor-reactive warm gradient mesh (hero only)
6. **AI typing effect** — Cycles through phrases about her work
7. **GSAP scroll reveals** — Fade up on enter viewport
8. **Timeline line draw** — Scrub-animated on scroll
9. **Skill bars** — Animate width on scroll enter
10. **Noise grain overlay** — Subtle texture over entire page
11. **Section dividers** — Gradient fade lines between sections
12. **Floating decorative elements** — Subtle CSS animation

### AI Element
- Client-side typing effect (no backend) cycling through personalized phrases
- WebGL generative art that's unique every visit (cursor-reactive)

---

## Architecture

```
src/
├── layouts/
│   └── Layout.astro          # Base HTML, cursor, scroll progress
├── pages/
│   └── index.astro           # Assembles all sections
├── components/
│   ├── Navbar.astro          # Fixed nav, mobile menu, resume download
│   ├── Hero.astro            # Name, typing effect, WebGL bg, CTAs
│   ├── GenerativeBg.tsx      # React island — WebGL fragment shader
│   ├── TypingEffect.tsx      # React island — AI typing animation
│   ├── About.astro           # Bio, Lottie figurine, quick stats
│   ├── Skills.astro          # 5 categories with progress bars
│   ├── Experience.astro      # Timeline, Verizon branded, metrics
│   ├── Projects.astro        # 6 project cards with 3D tilt
│   ├── Achievements.astro    # Awards and milestones
│   ├── BeyondWork.astro      # Hobbies — dancing, singing
│   ├── Education.astro       # JNTU details
│   ├── Contact.astro         # CTAs, footer
│   └── ScrollAnimations.astro # GSAP init, tilt, magnetic, reveals
└── styles/
    └── global.css            # Tailwind, cursor, grain, utilities
```

### Key Files for Common Updates
| Want to change... | Edit this file |
|-------------------|----------------|
| Colors/theme | `tailwind.config.mjs` + `src/styles/global.css` |
| Section content | Respective `src/components/*.astro` file |
| Skills list | `src/components/Skills.astro` (data at top) |
| Projects | `src/components/Projects.astro` (data at top) |
| Experience | `src/components/Experience.astro` (data at top) |
| Hero tagline/name | `src/components/Hero.astro` |
| Typing phrases | `src/components/TypingEffect.tsx` (phrases array) |
| Navigation links | `src/components/Navbar.astro` (links array) |
| WebGL colors | `src/components/GenerativeBg.tsx` (palette function) |
| Animations | `src/components/ScrollAnimations.astro` |
| Meta/SEO | `src/layouts/Layout.astro` |

---

## Sections Breakdown

### 1. Hero
- Availability badge ("Open to opportunities")
- Name in large Playfair Display serif
- Role + "at Verizon" (branded red)
- AI typing effect cycling phrases
- Personal quote in Caveat script
- Two CTAs: "Explore My Journey" + "Download Resume"
- WebGL generative background (React island, lazy-loaded)

### 2. About
- Lottie animated figurine (developer character)
- Rich personal bio (4 paragraphs, human voice)
- Quick stats: 3.5+ years, 400K+ daily requests, 6+ production systems
- Mentions hobbies briefly

### 3. Skills (Technical Expertise)
- 5 categories: Backend, Frontend, Data & Cloud, Architecture & Security, Tools
- Each skill has name, proficiency bar, and detail text
- Bars animate on scroll

### 4. Experience
- Verizon branded header
- Two roles with timeline
- Each role: summary, 3 metric badges, detailed highlight cards
- Timeline line draws on scroll

### 5. Projects (Featured Work)
- 6 project cards in 2-column grid
- Each: metric badge, impact line, description, tech tags
- 3D tilt on hover, gradient glow

### 6. Achievements
- 4 cards: Spotlight Award, TSEAMCET, Math Olympiad, Quality Champion
- Icon + title + description + detail

### 7. Beyond Work
- 3 cards: Dancing, Singing, Problem Solving
- Personal quote at bottom

### 8. Education
- JNTU Hyderabad, B.Tech CSE, 8.70 CGPA

### 9. Contact
- "Say Hello" (email), LinkedIn, Download Resume
- Footer with signature

---

## How to Update

### Add a new project
Edit `src/components/Projects.astro`, add to the `projects` array:
```js
{
  title: "Project Name",
  description: "What it does and why it matters.",
  tech: ["Tech1", "Tech2"],
  metric: "Key number",
  impact: "Business impact",
  gradient: "from-accent/10 to-accent-rose/5",
}
```

### Add a new role/experience
Edit `src/components/Experience.astro`, add to `experiences` array following the existing structure.

### Change colors
Edit `tailwind.config.mjs` → `theme.extend.colors` and update CSS variables in `global.css`.

### Add a new section
1. Create `src/components/NewSection.astro`
2. Import and add it in `src/pages/index.astro`
3. Add nav link in `src/components/Navbar.astro`

### Deploy
```bash
# Build
npm run build

# Preview locally
npm run preview

# Deploy to Netlify
# Option 1: Connect git repo to Netlify (auto-deploys on push)
# Option 2: Manual deploy
npx netlify deploy --prod --dir=dist
```

---

## Dependencies

| Package | Purpose | Size Impact |
|---------|---------|-------------|
| astro | Static site generator | Build-time only |
| @astrojs/react | React islands | ~2KB loader |
| @astrojs/tailwind | Tailwind integration | Build-time only |
| react / react-dom | Interactive components | ~45KB (only for islands) |
| gsap | Scroll animations, tilt, magnetic | ~45KB |
| tailwindcss | Styling | Build-time only (tree-shaken) |

### External Resources (CDN)
- Google Fonts: Inter, Caveat, Playfair Display
- DotLottie Player: Animated figurines
- Lottie animation: https://lottie.host/4db68bbd-31f6-4cd8-84eb-189572c9c7f2/VBjJYDrPJl.lottie

---

## Resume Source
Original PDF: `~/Public/Jyothika Bellamkonda Resume.pdf`  
Deployed at: `public/assets/Jyothika_Bellamkonda_Resume.pdf`  
Download URL: `/assets/Jyothika_Bellamkonda_Resume.pdf`

---

## Notes for Future Sessions
- LinkedIn couldn't be scraped (blocks bots). If certifications or additional details are available, add them to the Achievements section.
- No backend — everything is static/client-side. The AI typing effect runs purely in the browser.
- npm registry is set to Amazon CodeArtifact by default. Always use `--registry=https://registry.npmjs.org` for public packages.
- Node version on this machine is 18.x. Astro 5.x works but shows engine warnings (non-blocking).
- VPN can interfere with localhost dev server. Turn off VPN for local development.

---

## Updates Log

### v2 (May 7, 2026)
- **Font:** Changed to Quicksand (body) + Cormorant Garamond (headings) — softer, more feminine
- **Figurine:** Redesigned SVG with feminine features (long hair, earrings, blush, plant on desk)
- **Favicon:** Custom JB monogram with gradient (rose gold → dusty rose)
- **Certifications section:** 3 Coursera + 2 HackerRank verified certs
- **Coding Profiles section:** GitHub, LeetCode, HackerRank with SVG icons
- **Page load animation:** JB monogram pulse, fades out after 800ms
- **404 page:** Custom styled with gradient heading
- **More animations:** stagger-children, hover-glow, loader pulse
- **README.md:** GitHub profile README in PavanAditya style

### External Profiles
- GitHub: https://github.com/jyothika2501
- LeetCode: https://leetcode.com/u/jyothika_2501/
- HackerRank: https://www.hackerrank.com/profile/bjyothika25

### Certifications
- Coursera: Java Programming Specialization (4YOM24Z6OXGU)
- Coursera: Software Development Specialization (ZIQ4USY0WGK5)
- Coursera: Full Stack Development Certificate (GMW9X2WXPJWA)
- HackerRank: Python (Basic) — Verified
- HackerRank: Problem Solving (Basic) — Verified
