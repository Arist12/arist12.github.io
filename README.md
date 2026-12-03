# Yikai Zhang — personal site

A custom, minimal Astro site. Static HTML, local fonts, no browser-side JavaScript
in the production pages. Built independently of the old academic homepage template.

## Local preview

Requires Node.js 22.12+ (Node.js 24 recommended).

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4321/. Astro 7 keeps the development server running in the
background; stop it with `npx astro dev stop` from this directory.

## Edit the profile

Name, work, emails, social links and education: `src/data/profile.ts`.
Homepage wording and layout: `src/components/HomePage.astro`.
Styles: `src/styles/global.css`.

The homepage name uses Cormorant Garamond, medium italic. Fonts are served locally.

## Add a blog post

Copy `src/content/posts/first-post.md` to a descriptive filename, such as
`src/content/posts/llm-agents.md`. Replace the example content and metadata:

```yaml
---
title: "My article title"
description: "A short description for search results."
date: 2026-09-14
draft: false
rail: candle                                # optional: candle (default), manuscript or heraldry
cover: /images/llm-agents/cover.svg        # optional: thumbnail in the Writing list
hero:                                       # optional: figure under the title, above the text
  src: /images/llm-agents/hero.svg
  narrow: /images/llm-agents/hero-narrow.svg   # optional: served to phones
  alt: "What the figure shows."
  caption: "An optional caption."
---
```

Write the article below the metadata using Markdown. Its URL will be
`/writing/llm-agents/`. Add images to `public/images/` and reference them as
`![Description](/images/example.png)`.

- `draft: true` excludes a post from **both** lists and generated article URLs.
- The Writing navigation is always visible. Before the first post, its page shows
  “Notes and essays, coming soon.”
- `/writing/` lists all articles, each as a card with its `cover`. The About page
  does not list them; Writing is reached from the navigation.
- Articles share `src/layouts/ArticleLayout.astro`: title, description, author,
  date, the optional `hero` figure, and a comfortable reading column. It is the
  template for every post: a new Markdown file gets all of it, including the rail
  below, with nothing to set up.
- **The rail.** Once an article has three or more `##` headings, a column beside
  the text (`src/components/ArticleRail.astro`) stays in view while reading. From
  top to bottom it holds:
  - the article's title, which appears once the header has scrolled away and links
    back to the top;
  - the `##` headings, with the part being read marked (`###` headings structure
    the text but are not listed);
  - a small drawing that shows how far the page has been scrolled, with the
    percentage beside it;
  - the estimated reading time (`readingMinutes()` in `src/lib/posts.ts`: prose at
    230 words a minute plus 12 seconds per figure; code blocks are not counted).

  The rail has three looks, set per post with `rail:` in the metadata
  (`src/lib/rail.ts`):

  | `rail:` | The part being read | Progress | Colour |
  | --- | --- | --- | --- |
  | `candle` (default) | a star | a candle in a dish burns down and goes out at the end; the figure beside it counts down, from "100% left" to "0% left" | the orange of its flame |
  | `manuscript` | a pointing hand in place of the part's red Roman numeral | a quill draws a line | rubric red |
  | `heraldry` | a filled shield | the blade of a sword fills | azure |

  A look spends its colour on its marks only. The article beside it is not
  touched: links keep the site's blue, and so does the reading line on small
  screens.

  The candle is a line drawing, and is meant to sit on the page like type: lines
  in the ink of the text, the flame as the one spot of colour, no gradients, glow
  or shadow. A shaded, lifelike candle was tried and stood out from the flat page
  like a sticker. Its straight lines are boxes with square corners, which browsers
  snap to whole pixels; rounded boxes and SVG strokes are not snapped, and turn
  grey and soft on a display scaled to 125% or 150%. Check a change to it at those
  scales.

  All of it is driven by CSS scroll timelines, not by a script; browsers without
  them show the contents and the reading time, and leave out the rest. The rail
  needs a window at least 1260px wide. On smaller screens it is left out: the
  reading time is shown under the title instead, and a thin line along the top of
  the window shows the reading position. The styles are in `src/styles/rail.css`.
- **Type.** An article's title (on its page and in the Writing list) and its rail
  are set in EB Garamond (`--book` in `src/styles/global.css`). Everything in the
  text column stays in Inter: running text, the `##` and `###` headings in bold,
  captions, and everything inside a figure. Code is in Geist Mono. Headings were
  tried in Garamond and went back to Inter: a serif heading between sans
  paragraphs read as a change of voice, and the outline became harder to follow.
  A new look for the rail should keep to this: serif in the rail and the title
  only, one colour, and nothing that changes a figure.
- Footnotes are set as a small numbered list under the label "References".
- The included template is a draft and is never published by default.

## Rich formatting

Everything below is plain Markdown and is rendered at build time. The published
pages still contain no browser-side JavaScript.

**Maths.** Write `$e^{i\pi} + 1 = 0$` inline, or put `$$ … $$` on its own lines
for a displayed equation. KaTeX renders it during the build.

**Diagrams.** A fenced `dot` block becomes an inline SVG via Graphviz:

````markdown
```dot
digraph { rankdir=LR; Proposer -> Verifier -> Proposer; }
```
````

**Figures and captions.** Wrap anything in a `figure` directive to get a centred,
automatically numbered caption (`Fig. 1.`, `Fig. 2.`, … per article). Point it at
a file with `src`, or nest a diagram inside it. Add `wide` to let a figure spill
past the reading column. The caption is always the last paragraph in the block:

```markdown
:::figure{src="/images/ladder.svg" alt="Four bars of increasing length."}
The caption, which may contain *emphasis* and [links](/writing/).
:::

:::figure{wide}
```dot
digraph { a -> b }
```
The caption goes last; everything above it is the figure body.
:::
```

**Callouts.** `:::note`, `:::aside` and `:::warning`, with an optional title in
square brackets:

```markdown
:::note[A small aside]
Callouts hold a useful detail without breaking the flow of the article.
:::
```

**References.** Ordinary Markdown footnotes (`[^key]`) collect themselves into a
quiet list at the end of the article.

Hand-drawn figures belong in `public/images/` as `.svg` or `.png`; reference them
from the `figure` directive above, or inline as `![Description](/images/x.svg)`.

## Preview article typography

While the development server is running, open `/preview/article/` to see the draft
sample in the actual article layout, rail included. To compare the looks of the
rail on a real article, open `/preview/rail/candle/`, `/preview/rail/manuscript/` or
`/preview/rail/heraldry/`; a switch in the corner moves between them. These routes
are excluded from production builds and have `noindex` metadata. They are not
linked from the public Writing list.

If a change to the post metadata schema (`src/content.config.ts`) does not show
up in the development server, stop it, delete `.astro/` and `node_modules/.astro/`,
and start it again: the content store caches parsed metadata, defaults included.

## Publish to GitHub Pages

```sh
npm run build
```

The `dist/` folder contains the complete static site. The canonical site URL is
configured in `astro.config.mjs` as `https://arist12.github.io`.

Push changes to `main` to publish. `.github/workflows/deploy.yml` installs the locked
dependencies, builds the site, and deploys to GitHub Pages. The repository's Pages
source is GitHub Actions. You can also run the workflow manually from the Actions tab.

To publish a post directly on GitHub, add a Markdown file under `src/content/posts/`
with the metadata above and `draft: false`, then commit to `main`. The site rebuilds
automatically. Upload article images to `public/images/` in the same way.

This repository's history was rewritten to start at the redesign; the Jekyll
academic-homepage template that preceded it is no longer part of it.
