# CLAUDE.md

Personal website of Antoni Kępiński: one static page built with Astro and deployed to Cloudflare. See `readme.md` for commands and where things are.

- Plain CSS only: tokens and resets in `src/styles/global.css`, everything else in the page. No Tailwind, MDX, or UI framework.
- No client-side JavaScript. The page also has to work without web fonts (Lockdown Mode in Safari blocks them).
- The text lives in `src/pages/index.astro`. It should fit on one screen, so check the font size after changing its length.
- Fonts are licensed. Never commit an unencrypted font, convert one, or change it in any way other than dropping glyphs.
- Use en dashes (–), never em dashes (—).
- Run `pnpm lint` and `pnpm exec astro check` before you finish.
