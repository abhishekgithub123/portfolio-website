# Abhishek Pandey - Final Portfolio Website

Mind-blowing, final-version portfolio built with Next.js featuring:

- 3D animation with `three`, `@react-three/fiber`, `@react-three/drei`
- Stunning glassmorphism + gradient visuals
- AI chatbot (works in fallback mode and optional real model mode)
- Interactive project visualizations with `recharts`
- Live GitHub contribution graph
- Terminal-style developer introduction
- Resume-driven profile, experience, projects, and achievements

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Three.js
- Recharts
- Lucide Icons

## Folder Structure

```text
abhishek-portfolio/
├─ public/
├─ src/
│  ├─ app/
│  │  ├─ api/
│  │  │  └─ chat/
│  │  │     └─ route.ts        # AI chatbot API (fallback + OpenRouter mode)
│  │  ├─ globals.css           # Global styles + custom glass UI classes
│  │  ├─ layout.tsx            # Metadata and root layout
│  │  └─ page.tsx              # Main portfolio page
├─ .env.example                # Environment variable template
├─ package.json
└─ README.md
```

## Complete Setup (From Scratch)

### 1) Create Project

```bash
npx create-next-app@latest abhishek-portfolio
cd abhishek-portfolio
```

### 2) Install Dependencies

```bash
npm install framer-motion three @react-three/fiber @react-three/drei lucide-react react-github-calendar recharts clsx
```

### 3) Add Environment Variables (Optional for Real AI)

```bash
cp .env.example .env.local
```

Set:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

If this key is not set, chatbot still works using intelligent fallback responses.

### 4) Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5) Code Quality + Production Check

```bash
npm run lint
npm run build
```

## Vercel Deployment (Step-by-Step)

### Option A: Vercel Dashboard (Easy)

1. Push this project to GitHub.
2. Go to [Vercel New Project](https://vercel.com/new).
3. Import your GitHub repository.
4. Framework auto-detected as Next.js.
5. In **Environment Variables**, add:
   - `OPENROUTER_API_KEY` (optional)
6. Click **Deploy**.
7. After deployment, Vercel gives live URL.

### Option B: Vercel CLI

Install CLI:

```bash
npm i -g vercel
```

Login and deploy:

```bash
vercel login
vercel
```

For production deployment:

```bash
vercel --prod
```

## Final Customization Checklist

- Update GitHub username in `src/app/page.tsx` (`GitHubCalendar username`)
- Update LinkedIn/GitHub links in hero section
- Add your final project/demo links if required
- Add `OPENROUTER_API_KEY` on Vercel for real AI answers

## Notes

- This is intended as the final portfolio version.
- You can keep extending content without changing architecture.
