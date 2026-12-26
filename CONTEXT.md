# Project Context — `jpsr-portfolio.dev`

This file carries over the full context from the initial planning conversation so work can continue seamlessly inside the `jpsr-portfolio.dev` Antigravity project.

## Goals
1. **Rebuild portfolio website (`jpsr-portfolio.dev`)** inspired by [parthbhuptani.me](https://parthbhuptani.me/).
2. **Refresh GitHub profile** with a matching profile `README.md` (in a separate GitHub repo named exactly `<your-github-username>`).

---

## Current Project State
Scaffolded inside `/home/JeetPratapSinghRajput/jpsr-portfolio.dev` using `create-next-app@16.5.3`:
- **Framework:** Next.js `16.5.3` (App Router, `src/` directory, `@/*` alias, Turbopack)
- **React:** `19.3.1`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Installed packages:** `lucide-react`, `next-themes`, `framer-motion`
- **Note:** Default starter files (`src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`) have not been customized yet. Also read `AGENTS.md` (created by `create-next-app`) before editing Next.js 16 files.

---

## Design Inspiration Breakdown (`https://parthbhuptani.me/`)

Inspected live across the full page in both dark and light modes:

### Aesthetic & Theme
- Minimalist, high-contrast **monochrome-first** developer portfolio combining **bento-style bordered cards** (`1px` hairline borders) with **editorial numbered sections** (`01`–`05`).
- **Dark mode by default:** Deep/pure black canvas with subtle grid lines behind the hero, slightly elevated dark charcoal card interiors, crisp white headings, muted gray body/metadata text.
- **Light mode toggle:** Off-white/light-gray page background, crisp white cards with light-gray borders, near-black headings.
- **Restrained accents:** Solid white-on-black / black-on-white pill CTAs, monochrome grayscale GitHub contribution heatmap (`less` → `more`), green availability dot, subtle warm amber/gold status pills (`IN PROGRESS`, `COMPLETED`), colored brand icons inside tech pills.
- **Glassmorphism:** Translucent backdrop blur on the floating pill navbar and command palette modal.

### Typography
- **Sans-serif:** `Inter` (display headings, section titles, nav links, body copy)
- **Monospace:** `JetBrains Mono` (section numbers `01`–`05`, uppercase micro-labels like `BUILDING` / `LEARNING` / `DEVELOPER SNAPSHOT` / `CONTACT`, dates/years, GitHub contribution count, command palette shortcut hints `ESC` / `↑↓`, live ticking footer clock)

### Layout Structure (Top to Bottom)
1. **Floating Top Pill Navbar:** Centered sticky pill bar — avatar + short name (left), `About` / `Experience` / `Projects` / `Contact` (center), Search/Command Palette button + Theme toggle (right).
2. **Hero Section:** Rounded-square avatar, bold name with trailing period, animated typing role subtitle, concise bio, solid primary CTA pill (`See My Work`) + circular outline icon links (GitHub, LinkedIn, X, Medium, Email, Resume).
3. **3-Card Bento Status Row:** Availability pill (`Open to opportunities` with green dot), `BUILDING`, and `LEARNING`.
4. **`01 About`:** Short narrative paragraphs + bordered `DEVELOPER SNAPSHOT` card with concise bullets.
5. **`02 Experience`:** Bordered experience cards with company link, role, monospace date range, and summary.
6. **`03 Projects`:** `2×2` grid of featured project cards — preview thumbnail at top, title + status pill (`IN PROGRESS` / `COMPLETED`) + year, short description, bordered mini tech-stack pills with icons, `live ↗` / `source` links, and inline expandable `View details ⌄` / `Hide details ⌃` section with extra summary & italic tagline. Followed by a centered `View Project Archive →` button linking to `/projects`.
7. **`04 Skills & Technologies`:** Wrapping grid of rounded pill badges with crisp icons.
8. **`05 GitHub Activity`:** Bordered card showing `@username`, contribution total, monochrome grayscale contribution heatmap grid, and `less → more` legend.
9. **Contact Card:** Bordered card (`CONTACT` / `Let's build something.`), collaboration invite, pill email CTA, and circular social/resume icon links.
10. **Footer:** Copyright on the left + live ticking local time (`• City, India · HH:MM:SS AM/PM`) on the right.

### Interactive Details
- **Command Palette** (`⌘K` / `Ctrl+K` and navbar search button) with keyboard navigation (`↑↓`, `Enter`, `ESC`) to jump to sections, browse projects, switch theme, or copy email.
- **Theme Switcher** (dark ↔ light via `next-themes`).
- **Typing Hero Subtitle** cycling through roles.
- **Expandable Project Details** inline inside each card.
- **Editorial Section Dividers:** Numbered `01`–`05` headings paired with full-width horizontal hairlines and trailing `+` markers.
- **Live Local Clock** in the footer.

---

## Other Reference Portfolios Discussed
- [chanhdai.com](https://chanhdai.com/) — pixel-precise monochrome design engineer portfolio with `⌘K`, GitHub contribution tracker, micro-interactions (open-source).
- [ramx.in](https://ramx.in/) — sleek full-stack/AI portfolio with experience timeline, projects, blog (open-source template counterpart).
- [aayushbharti.in](https://aayushbharti.in/) — modern full-stack/AI portfolio style.
- [chronark.com](https://chronark.com/) — dark monochrome minimalism (`chronark/chronark.com`).
- [paco.me](https://paco.me/) — extreme typographic minimalism.
- [rauno.me](https://rauno.me/) — OS-inspired interactive minimalism with floating dock.
- [leerob.com](https://leerob.com/) (`leerob/leerob.io`) — content-forward developer site + MDX.
- [theodorusclarence.com](https://theodorusclarence.com/) — clean developer portfolio/blog.
- Open-source starters: `magicuidesign/portfolio`, `manuarora700/simple-developer-portfolio-website`.
- Galleries: [bentogrids.com](https://bentogrids.com/), [a1.gallery](https://a1.gallery/), [onepagelove.com](https://onepagelove.com/).

---

## Repo Naming Conventions Discussed
- **Website repo:** `jpsr-portfolio.dev` (matches custom-domain style like `satnaing.dev` / `leerob.io`).
- **GitHub Profile README repo (separate):** exact GitHub username (`github.com/<username>/<username>`) with root `README.md`.
- **Note for GitHub Pages vs. Vercel:** Next.js App Router works best on Vercel/Netlify (supports dynamic GitHub fetching, ISR, etc.); GitHub Pages requires `output: 'export'` and static-only data.

---

## Recommended Next Steps in the New Project Chat
1. **Collect personal details** to populate a centralized `src/data/site.ts` (avoid placeholder fiction once provided):
   - Display name, short navbar brand name, avatar image (or initials/placeholder), city/timezone (`Asia/Kolkata`?)
   - Typing subtitle roles, short hero bio, `BUILDING` / `LEARNING` status cards, `DEVELOPER SNAPSHOT` bullets
   - Experience entries (role, company, URL, dates, description)
   - Featured 4 projects (+ archived projects for `/projects`): title, status, year, description, extended details, tagline, tech stack, live URL, repo URL, preview images
   - Skills list
   - Social links (GitHub username, LinkedIn, X, email, resume PDF link, custom domain)
2. **Confirm design tweaks** (strict monochrome vs. subtle accent color, dark default + light toggle, whether to include a blog/notes section).
3. **Implement the Next.js app** (theme tokens, `Inter` + `JetBrains Mono`, floating pill navbar, `⌘K` command palette, hero + status cards, `01`–`05` sections, live GitHub contribution heatmap with fallback, `/projects` archive page, contact card, live footer).
4. **Build matching GitHub Profile `README.md`** (clean monochrome aesthetic aligned with the portfolio) and verify the portfolio build + UI in the browser.
