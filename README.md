# Uzair Fayyaz — Portfolio

Personal portfolio site showcasing experience as a Full Stack Software Engineer specializing in React and Node.js. Highlights work in healthcare systems, API development, and AI-integrated web applications.

**Live site:** [Add your deployed URL here, e.g. https://uzair-dev.vercel.app]

---

## About

This is my personal portfolio website built with Next.js. It includes:

- **Experience** — Technology Rivers, Freelance, KodeAlpha
- **Projects** — Clinical insights platform, healthcare networking, enterprise portals, AI-integrated apps
- **Skills** — Frontend (React, TypeScript, Next.js), Backend (Node.js, PostgreSQL), AI (LangChain, OpenAI), Cloud (AWS, Docker)
- **Contact** — Form wired to `/api/contact` with validation

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4, shadcn/ui, Framer Motion
- **Backend:** Next.js API routes, Zod validation, Prisma (optional)
- **Deploy:** Vercel-ready (or any Node/static host)

---

## Quick Start

```bash
# Install dependencies
npm install
# or
bun install

# Run development server
npm run dev
# or
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
# Build for production
npm run build
npm run start
```

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Portfolio page (profile, experience, projects, contact)
│   ├── layout.tsx        # Root layout, theme, metadata
│   └── api/
│       └── contact/      # POST /api/contact (Zod-validated)
├── components/ui/        # shadcn/ui components
├── hooks/
└── lib/
```

---

## Contact

- **Email:** uzairfayyaz01@gmail.com  
- **LinkedIn:** [uzair-fayyaz](https://www.linkedin.com/in/uzair-fayyaz)  
- **GitHub:** [uzairfayyaz](https://github.com/uzairfayyaz)

---

Built with Next.js, Tailwind, and shadcn/ui.
