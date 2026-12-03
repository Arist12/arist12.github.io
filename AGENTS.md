# Working in this repository

Yikai Zhang's personal site: a static Astro site with two pages (About, Writing) and one
article template. A push to `main` publishes it at https://arist12.github.io.

This file is the entry point for an agent: the workflow for a new post, and the rules of the
template. The detail is written once, elsewhere; don't copy it back here.

- [`README.md`](README.md): what the site and the article template consist of, and why the
  template looks the way it does.
- [`.cursor/rules/blog-post-formatting.mdc`](.cursor/rules/blog-post-formatting.mdc): the
  Markdown available in a post (maths, diagrams, figures, callouts, footnotes). Cursor loads
  it by itself when a post is open.

## Publishing a new post

The template is finished, and every post gets it automatically. A new post is one Markdown
file and its images. It needs no layout, CSS or configuration work, and should not touch any.

1. **Create** `src/content/posts/<slug>.md` from the sample, `src/content/posts/first-post.md`.
   Set `title`, `description` and `date`, and set `draft: false` (the sample is a draft and
   stays one). The post's URL will be `/writing/<slug>/`. The other metadata fields are in
   README, "Add a blog post".
2. **Write** the post in Markdown. Give it three or more `##` parts with short names, 28
   characters or fewer: they become the contents in the rail beside the text. Use `###` for
   the points inside a part; they are not listed.
3. **Add images** under `public/images/<slug>/`. A `cover` (16:10) shows in the Writing list,
   a `hero` under the title. The template never changes a figure.
4. **Preview** it: `npm run dev`, then open `http://127.0.0.1:4321/writing/<slug>/`. A post
   with `draft: true` has no page, not even locally. Stop the server with `npx astro dev stop`.
5. **Check the build**: `npm run check` must exit 0 (on Windows, see below). It catches what
   the development server hides, such as a broken diagram.
6. **Publish**: commit and push to `main`. The deploy takes about a minute; `gh run watch`
   follows it. Then open the live URL and confirm the post is there.

Pushing is publishing. Unless Yikai has said to publish directly, show him the local preview
and push when he says so.

In the preview, look at the post in a window at least 1260px wide, where the rail shows, and
at phone width, where it does not: the contents should read as a progression, no heading
should wrap in the rail, and every figure should be legible in both.

A post may be in Chinese. Its headings are then set in the reader's system font in the rail,
because EB Garamond has no Chinese glyphs.

## The article template

One layout serves every post: `src/layouts/ArticleLayout.astro`, with the rail in
`src/components/ArticleRail.astro` and `src/styles/rail.css`. On a wide screen the rail lists
the `##` parts with a star on the one being read; below them a candle burns down as the page
is read, beside a count of what is left and the reading time. `/preview/article/` shows it
on the sample post while the development server runs.

It took several rounds with Yikai to get here, and the choices are deliberate. Keep them
unless he asks for a change:

- **Clarity first, minimal second.** Nothing decorative may make the text or a figure harder
  to read. When in doubt, leave it out.
- **One template.** There is no per-post theme and no metadata for the rail. Two other looks
  were built and removed; README, "The rail", lists them with everything else that was tried
  and dropped. Read it before proposing something similar.
- **Type.** EB Garamond for the article's title and the rail, nowhere else. Everything in
  the text column is Inter, with `##` and `###` in bold Inter. Code is Geist Mono.
- **Colour.** Ink and greys, the site's blue for links, and one warm colour: the orange of
  the candle's flame and of the star. It stays that small.
- **Flat.** No gradients, glow or shadow. The candle is a line drawing in the ink of the text.
- **Figures belong to the post.** The template does not restyle them.
- **No script.** The published pages contain no JavaScript; the rail is scroll-driven CSS.

If he does ask for a change to the template:

- Judge it in the production build, not only in `npm run dev`: build as in step 5, then
  `npx astro preview`. The build's CSS minifier has dropped rules that worked in the
  development server (see the note on `animation-timeline` in `rail.css`).
- Look at it at 125% and 150% display scale as well as 100%. Thin lines that are not snapped
  to whole pixels turn grey and soft there (README, "The rail").
- Show him a local preview before pushing.

## Running it on Windows

- Node.js 22.12 or later is needed (24 recommended). If `node` is not on `PATH`, look for a
  portable copy under `%USERPROFILE%\.local\node\` and prepend its folder to `PATH` for the
  session.
- If `npm ci` fails with `UNABLE_TO_GET_ISSUER_CERT_LOCALLY`, the network re-signs TLS: set
  `NODE_OPTIONS=--use-system-ca` and run it again.
- `npm run check` calls `rm -rf` and fails in PowerShell and `cmd`. The equivalent:

  ```powershell
  Remove-Item -Recurse -Force .astro, node_modules\.astro -ErrorAction SilentlyContinue
  npx astro build
  ```
