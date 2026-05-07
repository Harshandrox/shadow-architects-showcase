# SHADOW. Architects

**SHADOW. Architects** is the official portfolio website for a multidisciplinary architecture and interior design studio based in India. The site showcases the studio's philosophy, services, team, and curated project portfolio through a refined, editorial-grade digital experience.

Built with a modern React stack and styled for warmth and clarity, the site emphasizes typography, generous whitespace, and subtle motion — mirroring the studio's design sensibility.

---

## Live Preview

[Open Preview](https://id-preview--8fb8bc3d-be5a-485f-ad19-212b19321692.lovable.app)

---

## Features

| Section | Description |
|---------|-------------|
| **Hero** | Full-screen immersive landing with studio tagline and CTAs |
| **About** | Studio philosophy and founding team profiles |
| **Services** | Six disciplines — Architecture, Interiors, Consultation, Execution, Planning, Landscape |
| **Projects** | Curated masonry portfolio with hover interactions |
| **Contact** | Inquiry form for prospective clients |
| **Footer** | Studio contact details and navigation |
| **Responsive** | Fully responsive across mobile, tablet, and desktop |
| **Smooth Scroll** | Anchor navigation with smooth scrolling |
| **Lazy Loading** | Images load on-demand for performance |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [React 18](https://react.dev/) |
| Build Tool | [Vite 5](https://vitejs.dev/) |
| Language | [TypeScript 5](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) |
| Components | [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives) |
| Routing | [React Router 6](https://reactrouter.com/) |
| State / Server Cache | [TanStack Query](https://tanstack.com/query) |
| Forms | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Charts | [Recharts](https://recharts.org/) |
| Carousels | [Embla Carousel](https://www.embla-carousel.com/) |
| Calendar | [react-day-picker](https://react-day-picker.js.org/) |
| Testing | [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) |

---

## Prerequisites

### All Platforms

- **Node.js** `18.x` or higher (LTS recommended)
- **npm** `9.x` or higher (comes with Node.js)
  - *or* **Bun** `1.x` or higher
  - *or* **pnpm** `8.x` or higher

### Verify Installation

```bash
node --version    # Should print v18.x.x or higher
npm --version     # Should print 9.x.x or higher
```

### Windows Specific

- Windows 10/11 (64-bit)
- PowerShell or Command Prompt
- Optional: [Git for Windows](https://git-scm.com/download/win) (for cloning)

### Linux Specific

- Ubuntu 20.04+, Fedora 38+, Debian 11+, or equivalent
- `curl` or `wget` installed
- `build-essential` package (for native dependencies):

```bash
# Debian / Ubuntu
sudo apt update && sudo apt install -y build-essential curl

# Fedora / RHEL
sudo dnf groupinstall -y "Development Tools"
```

---

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd vite_react_shadcn_ts
```

### 2. Install Dependencies

**Using npm (all platforms):**

```bash
npm install
```

**Using Bun (all platforms):**

```bash
bun install
```

**Using pnpm (all platforms):**

```bash
pnpm install
```

### 3. Start Development Server

**npm:**

```bash
# Windows
npm run dev

# Linux
npm run dev
```

**Bun:**

```bash
# Windows
bun run dev

# Linux
bun run dev
```

**pnpm:**

```bash
# Windows
pnpm dev

# Linux
pnpm dev
```

The dev server will start on `http://localhost:8080`.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server (port 8080) |
| `npm run build` | Build for production |
| `npm run build:dev` | Build for development mode |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |
| `npm run test` | Run Vitest tests once |
| `npm run test:watch` | Run Vitest in watch mode |

> Replace `npm` with `bun` or `pnpm` if using those package managers.

---

## Project Structure

```
.
├── public/                   # Static assets (favicon, robots.txt)
├── src/
│   ├── assets/               # Images (hero, about, team, projects)
│   ├── components/
│   │   ├── ui/               # shadcn/ui components (reusable primitives)
│   │   ├── About.tsx         # Studio & team section
│   │   ├── Contact.tsx       # Contact form section
│   │   ├── Footer.tsx        # Footer
│   │   ├── Hero.tsx          # Full-screen hero landing
│   │   ├── Navbar.tsx        # Top navigation bar
│   │   ├── NavLink.tsx       # Smooth-scroll nav link
│   │   ├── Projects.tsx      # Portfolio masonry grid
│   │   ├── Services.tsx      # Services grid
│   │   └── WhatsAppButton.tsx# (optional) WhatsApp floating button
│   ├── hooks/
│   │   ├── use-mobile.tsx    # Mobile breakpoint detection
│   │   └── use-toast.ts      # Toast notification hook
│   ├── lib/
│   │   └── utils.ts          # cn() utility (clsx + tailwind-merge)
│   ├── pages/
│   │   ├── Index.tsx         # Main landing page (composes all sections)
│   │   └── NotFound.tsx      # 404 catch-all page
│   ├── App.tsx               # Root app with routing & providers
│   ├── index.css             # Global styles, CSS variables, Tailwind directives
│   ├── main.tsx              # React root render
│   └── test/                 # Unit test files
├── index.html                # HTML entry point with meta tags & fonts
├── tailwind.config.ts        # Tailwind theme configuration
├── vite.config.ts            # Vite build configuration
├── tsconfig.json             # TypeScript compiler options
├── eslint.config.js          # ESLint rules
└── package.json              # Dependencies & scripts
```

---

## Design System

The site uses a custom design system built on Tailwind CSS with semantic tokens:

- **Primary Font**: Playfair Display (display headings)
- **Body Font**: Inter (UI text, paragraphs)
- **Color Palette**: Warm dark theme with HSL-based CSS variables
- **Elevation**: Custom shadow tokens (`--shadow-card`, `--shadow-elegant`)
- **Animation**: Fade-in, fade-up, float, and hover-lift transitions

Custom design tokens are defined in `src/index.css` and referenced via Tailwind classes.

---

## Environment Variables

No environment variables are required to run this project in development. All configuration is static.

If deploying to production, ensure your hosting platform supports **client-side routing** (SPA fallback to `index.html`).

---

## Building for Production

```bash
npm run build
```

The production build is output to the `dist/` folder. You can preview it locally with:

```bash
npm run preview
```

---

## Browser Support

- Chrome / Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile Safari & Chrome

---

## License

This project is proprietary to SHADOW. Architects.

---

## Credits

- Designed & developed with [Lovable](https://lovable.dev)
- Typography: Google Fonts (Playfair Display, Inter)
- Icons: Lucide
