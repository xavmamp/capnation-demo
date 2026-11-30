# Capnation Demo

> A read-only, mock-data showcase of Capnation: a retro-styled social feed with film-frame previews, one-line captions, and tags checked against cast data.

**Live demo:** <a href="https://capnation-demo.vercel.app/" target="_blank" rel="noopener noreferrer">Open the live demo</a>

This is a small public demo of the interface and its core interactions. It is **not** the full application: there is no backend, no accounts, no uploads, and no real film stills. Everything you see runs on hand-written mock data.

![Capnation demo screenshot](./public/demo-screenshot-2026.png)

## What the demo shows

- **Retro social-network interface:** flat blue header, boxed modules, compact text, and a chronological feed with a button to show all older posts.
- **Category-first tag input:** choose a title, actor, or character category, then search. Actor and character suggestions are limited to the selected title's cast.
- **Feed filters:** narrow the feed by title, actor, and character. Categories combine with AND; multiple values in one category combine with OR.
- **Post cards and profile page:** frame previews, captions, tags, likes, a post wall, and favorite titles.

## What is not included

- Authentication, uploads, comments, flags, and moderation
- Any live metadata service. All titles, cast lists, and tags are mock data
- Film stills; posts use typographic previews instead
- The production schema, validation logic, and tooling

## Design notes

- **Tags are identities, not strings.** A tag points at a canonical entity, so "Keanu Reeves" and "keanu" can't become two tags, and a film and a series that share a number can't collide.
- **Invalid input is made impossible, not rejected.** Choosing a title first narrows every other tag to that title's cast.
- **Captions are free text.** Spelling isn't policed in the full application; this demo is read-only.

## Run locally

```bash
git clone https://github.com/xavmamp/capnation-demo.git
cd capnation-demo
npm install
npm run dev
```

Then open the address printed in the terminal.

## Tech

Next.js (React), plain CSS with CSS variables for the theme, and static mock data.

## License

The code is released under the [MIT License](LICENSE).

The Capnation name and logo are not licensed for use by others.
