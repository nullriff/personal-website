# personal-website

Personal website. Markdown in, website out.

Built with [Astro](https://astro.build) — content collections, zero client-side
JavaScript, self-hosted fonts. Publishing a post means dropping a `.md` file
into `src/content/blog/` and committing.

## Commands

| Command           | Action                               |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Dev server at http://localhost:4321  |
| `npm run build`   | Production build to `./dist/`        |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Prettier + ESLint checks             |
| `npm run format`  | Auto-format the codebase             |

## Publish a post

1. Create `src/content/blog/my-post-slug.md` — the filename becomes the URL:
   `/blog/my-post-slug/`
2. Add frontmatter:

   ```md
   ---
   title: My post
   description: One-line summary for lists and meta tags
   pubDate: 2026-11-09
   tags: [notes]
   draft: true
   image: ./images/cover.jpg
   imageAlt: Description of the cover image
   ---

   Body text in Markdown…
   ```

3. Keep `draft: true` while writing — drafts never render anywhere. Set it to
   `false` (or remove the line) when the post is ready.
4. Commit and push. The host rebuilds the site and the post is live.

Body images: drop the file into `src/content/blog/images/` and reference it
relative to the post: `![Alt text](./images/pic.jpg)`.

## Files

- `src/config.ts` — name, tagline, email, social links, recent-post count.
- `src/assets/` — the two placeholder photos on the home page (portrait +
  inline figure). Drop in your own photos and update the imports in
  `src/pages/index.astro`.
- `src/styles/tokens.css` — colours, fonts, sizes, content width. Every style
  reads these variables, so retheming the site = editing this one file.
- `src/pages/index.astro` — home page copy (bio paragraphs).
- `astro.config.mjs` — set `site` to the real domain before deploying.

## Structure

```
├── astro.config.mjs
├── public/
│   └── favicon.svg
├── src/
│   ├── config.ts              ← personal details
│   ├── content.config.ts      ← post frontmatter schema
│   ├── content/blog/          ← posts live here
│   │   └── images/            ← images referenced by posts
│   ├── components/
│   │   ├── Footer.astro
│   │   └── PostListItem.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro        ← home
│   │   ├── 404.astro
│   │   ├── rss.xml.js
│   │   └── blog/
│   │       ├── index.astro    ← all posts
│   │       └── [...slug].astro ← post template
│   ├── styles/
│   │   ├── tokens.css         ← design tokens (retheme here)
│   │   └── global.css
│   └── utils/
│       └── date.ts
```

## Deploy

1. Push this folder to a GitHub repository.
2. Import the repo on [Vercel](https://vercel.com) (or Netlify) — Astro is
   auto-detected, zero configuration. The free tier is enough.
3. Update `site` in `astro.config.mjs` to the final URL.
4. From now on, every push to `main` rebuilds and publishes the site — which is
   what makes "commit a Markdown file" the whole publishing workflow.

## Extending later

The building blocks (collection schema, `BaseLayout`, post list component) are
ready for additions: a projects page, tag pages, dark mode, analytics. Add a
page under `src/pages/` and go.
