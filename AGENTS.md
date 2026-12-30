# AGENTS.md

This file provides guidance for AI coding agents working in this repository.

## Project Overview

An Astro 5 blog deployed on **Cloudflare Workers** as a static site. Supports bilingual content (English / Traditional Chinese) at separate URLs: English at `/`, Chinese at `/zh/`.

## Environment Requirements

- Node.js >= 22
- Dependencies: `npm install`

## Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Local dev server (`localhost:4321`) |
| `npm run build` | Production build to `./dist/` |
| `npm run check` | Full validation: build + tsc + wrangler dry-run |
| `npm run deploy` | Deploy to Cloudflare Workers |

**Always run `npm run build` to validate changes before finishing a task.** A successful build is required — fix any errors before marking work complete.

## Repository Layout

```
src/
├── components/
│   ├── BaseHead.astro      # <head>, hreflang tags + inline language-redirect script
│   ├── Header.astro        # Site nav + LangToggle
│   ├── LangToggle.astro    # Link to the same page in the other locale
│   ├── HeaderLink.astro
│   ├── Footer.astro
│   └── FormattedDate.astro
├── content/
│   └── blog/               # Blog posts (.mdx)
├── content.config.ts       # Zod schema for blog collection
├── layouts/
│   ├── Page.astro          # Shared page shell
│   └── BlogPost.astro      # Article page layout
├── pages/
│   ├── index.astro
│   ├── about.astro
│   ├── projects.astro
│   ├── cv.astro
│   ├── tags/
│   ├── blog/index.astro
│   ├── blog/[...slug].astro
│   └── rss.xml.js
├── data/                   # Projects, CV projects, travel places
├── utils/                  # i18n, posts and tags helpers
├── styles/global.css
└── consts.ts
public/                     # Static assets (images, fonts)
wrangler.json               # Cloudflare Workers config
astro.config.mjs            # Astro config (i18n, mdx, sitemap, react, tailwind, cloudflare adapter)
```

## Bilingual System

Astro i18n serves English at `/` and Chinese at `/zh/` from the same page files (`fallbackType: "rewrite"` in `astro.config.mjs`). `<html lang>` (`"en"` or `"zh-TW"`) is set at build time from the locale. `localStorage` key `lang` only remembers the visitor's choice so that `BaseHead.astro` can redirect to the matching URL. Use `localizedHref` from `src/utils/i18n.ts` for internal links. CSS hides the other language:

```css
html[lang="zh-TW"] [data-en] { display: none; }
html[lang="en"]    [data-zh] { display: none; }
```

### Bilingual markup patterns

**Astro pages** (`<T en="English text" zh="中文文字" />` for plain text, spans when it contains markup):
```html
<span data-en>English text</span>
<span data-zh>中文文字</span>
```

**MDX blog posts** (blank lines inside the divs are required for Markdown parsing):
```mdx
<div data-en>

English paragraph.

</div>

<div data-zh>

中文段落。

</div>
```

### Blog post frontmatter schema

```yaml
title: string           # English — used for SEO/meta
titleZh?: string        # Chinese display title
description: string     # English — used for SEO/meta
descriptionZh?: string  # Chinese description
summary?: string        # One line for post lists; falls back to description
summaryZh?: string      # Chinese version of summary
pubDate: date
updatedDate?: date
heroImage?: string      # Path relative to public/
tags?: string[]         # Generates tag pages; defaults to []
```

## Rules and Constraints

1. **Only `.mdx` for blog posts.** Never create `.md` files under `src/content/blog/`.
2. **MDX void elements must self-close:** `<br/>`, `<hr/>`, `<img/>`. A bare `<br>` will break the MDX build.
3. **`title` stays in English.** It feeds `<title>` and OpenGraph tags. Put the Chinese title in `titleZh`.
4. **Do not touch `dist/`** (build output) or `worker-configuration.d.ts` (auto-generated).
5. **Verify the build passes** with `npm run build` before completing any task.
