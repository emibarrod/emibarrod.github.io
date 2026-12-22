# emibarrod.com

Personal website, technical blog, TIL log, projects portfolio, and printable CV of **Emilio Barragán Rodríguez**, built with **Astro 5 + Tailwind CSS v4** and hosted on **GitHub Pages**.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start local dev server (includes `draft: true` posts & TILs) |
| `npm run build` | Build production static site to `dist/` + generate Pagefind search index |
| `npm run preview` | Preview the built production site locally (including Pagefind search) |
| `npm run check` | Run Astro & TypeScript diagnostics |
| `npm run new:post "Title"` | Scaffold a new draft blog post in `src/content/blog/` |
| `npm run new:til "Title"` | Scaffold a new draft TIL note in `src/content/til/` |

## Authoring Content

- **Blog posts:** `src/content/blog/*.md` (or `.mdx`). Supports Expressive Code (`title="file.py"`, copy button, dual light/dark themes), Mermaid diagrams (` ```mermaid `), KaTeX math (`$...$` / `$$...$$`), automatic TOC, reading time, tags, and `draft: true`.
- **TIL notes:** `src/content/til/*.md`.
- **Projects:** `src/content/projects/*.md`.
- **CV:** `src/data/cv.ts` (rendered at `/cv` with print-optimized PDF export).

## Deployment & Domain (`emibarrod.com`)

Pushing to `master` automatically builds and deploys `dist/` to GitHub Pages via `.github/workflows/deploy.yml`. The custom domain is preserved via `public/CNAME`.
