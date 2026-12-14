# Changelog

All notable changes to the site itself (not its content) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- `diagram` shortcode that embeds a standalone HTML diagram from `static/diagrams/` in an iframe, with a link to open it full screen that also serves feed readers.
- `assets/js/diagram.js`, which sizes diagram iframes to their content and keeps them sized as the diagram grows or shrinks. Loaded only on pages that use the shortcode.
- `AGENTS.md` with agent instructions: content is the author's own words and must not be written by agents, plus site layout, diagram usage, and build and deploy notes.
- `.claude/settings.json` with project tool permissions.
- `tweet` shortcode replacing the embedded one Hugo removed in v0.156.0, so existing posts keep working unchanged. Falls back to a plain link when the embed cannot be fetched.

### Changed

- The GitHub Actions workflow no longer pins Hugo to 0.92.0. It installs the latest `withdeploy` release straight from the Hugo releases, replacing `peaceiris/actions-hugo`, which cannot install a build that includes `hugo deploy`.
- `actions/checkout` updated from `master` to `v7`.
- Templates and config updated to build on current Hugo (tested with 0.170.0) with the same output as before:
  - `.NextPage`/`.PrevPage` replaced by `.Next`/`.Prev`.
  - Author details moved from the top-level `Author` key to `params.author`.
  - `.Site.Data` replaced by `hugo.Data`, `.Site.LanguageCode` by `.Site.Language.Locale`, `.Params.keywords` by `.Keywords`.
  - Config keys renamed: `languageCode` to `locale`, `Paginate` to `pagination.pagerSize`, `disqusShortname` to `services.disqus.shortname`, `privacy.twitter` to `privacy.x`, and `preserveTaxonomyNames` replaced by `capitalizeListTitles: false`.
  - Summaries are converted back to plain text, as `.Summary` now returns HTML.
  - Category and series listings urlize taxonomy keys, which are no longer urlized by Hugo.

### Removed

- The `hugo-github` module import, `go.mod`, `go.sum` and the unused `repo_info.html` partial. The module relied on `getJSON`, which no longer exists.
