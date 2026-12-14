# AGENTS.md

This is the source of [ig.nore.me](https://ig.nore.me), Arjen Schwarz's personal blog, built with [Hugo](https://gohugo.io/).

## The one rule: do not write the blog

Everything under `content/` is the author's own words. Agents MUST NOT write, rewrite, extend, summarise into, or "improve" the prose of any post, page, weekly note, or other content file. This includes drafting new posts, filling in placeholder text, and editing for tone or style.

Allowed in `content/`, only when asked:

- Mechanical changes that don't alter the words: fixing a broken link or image path, front matter fields, renaming or moving files, converting a post to a page bundle.
- Inserting a shortcode call or asset reference at a place the author points to.
- Adding non-prose assets to a page bundle (images, diagram files).

If a task seems to need new prose (a caption, an intro sentence, alt text), ask the author for the words instead of writing them.

## Fair game

The site itself: `layouts/` (templates, partials, shortcodes), `assets/` (CSS, JS), `static/`, `archetypes/`, `data/`, `config.yaml`, `.github/` workflows, and tooling.

## Layout

- `config.yaml` — site config. Goldmark `unsafe: true` is on, so raw HTML in Markdown is rendered. Author details live under `params.author`.
- `content/<section>/` — sections: `posts`, `linkposts`, `weeklynotes`, `presentations`, `videos`, `sleep`, `podcasts`, `podcastlink`, `pages`. Newer posts are page bundles (`content/posts/<date>-<slug>/index.md` with assets alongside); older ones are single `.md` files.
- `layouts/` — no theme; all templates live here. `_default/baseof.html` is the base, with `extrahead` and `belowfooter` blocks for per-template additions.
- `layouts/shortcodes/` — custom shortcodes. `tweet.html` replaces the embedded shortcode Hugo removed; it fetches embed HTML at build time and falls back to a plain link.
- `assets/` — CSS and JS processed through Hugo Pipes (minify + fingerprint). The front end uses jQuery.
- `static/` — files copied as-is.

## Interactive diagrams

Diagrams are standalone HTML files in `static/diagrams/`, embedded in an iframe by the `diagram` shortcode (`layouts/shortcodes/diagram.html`, resize script in `assets/js/diagram.js`):

```
{{< diagram "my-diagram.html" >}}
{{< diagram src="my-diagram.html" height="600" title="Request flow" link="Open the diagram" >}}
```

- Without `height` the iframe sizes itself to the diagram and follows it when it grows or shrinks.
- The link below the iframe is what feed readers get, since they drop iframes.
- Do not put diagram `.html` files in a page bundle: Hugo treats HTML there as content, and newer versions fail the build on it.
- A diagram should be self-contained (inline CSS and JS, or files beside it in its own folder under `static/diagrams/`) and have a transparent or white background with no body margin.

## Template conventions

- `.Summary` returns HTML in current Hugo. The templates show it as plain text: `{{ .Summary | plainify | htmlUnescape }}`.
- Keys from `.Site.Taxonomies.<name>` are lowercased but not urlized (`weekly notes`). Templates that build URLs or look up data by term apply `urlize` first.

## Build and deploy

- Preview locally: `hugo server`
- Build: `hugo` (output in `public/`, not committed)
- Deployment happens in GitHub Actions (`.github/workflows/push.yml`) on every push: all branches deploy to the test bucket, `master` also deploys to production. Pushing to `master` publishes the site.
- NEVER run `hugo deploy` locally.
- CI installs the latest Hugo `withdeploy` release (no version pin; this is not the extended build, so no SCSS or WebP encoding), so a new Hugo release can break the build. Run `hugo --logLevel info` locally and fix any deprecation notices before they turn into errors.
