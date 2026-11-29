# Capnation Demo

> A read-only, mock-data showcase of Capnation: a retro-styled social feed where every post is a frame from a film, a one-line caption, and tags that are checked against cast data.

**Live demo:** <add link once deployed>

This is a small public demo of the interface and one core interaction. It is **not** the full application: there is no backend, no accounts, no uploads, and no real data. Everything you see runs on hand-written mock data.

## What the demo shows

- **Retro social-network interface:** flat blue header, boxed modules, compact text, and a plain chronological feed with "Older posts" pagination.
- **Category-first tag input:** pick a category (Title, Actor, Character), then type. Suggestions are scoped to the category, and Actor and Character options are limited to the cast of the title you chose.
- **Feed filters:** narrow the feed by title, actor, and character. Different categories combine with AND, and several values within one category combine with OR.
- **Post cards and profile page:** a frame, a caption, tags, likes, and a profile with a post wall and favorites.

## What is not included

- Authentication, uploads, comments, flags, and moderation
- Any live metadata service. All titles, cast lists, and tags are mock data
- The production schema, validation logic, and tooling

## Design notes

- **Tags are identities, not strings.** A tag points at a canonical entity, so "Keanu Reeves" and "keanu" can't become two tags, and a film and a series that share a number can't collide.
- **Invalid input is made impossible, not rejected.** Choosing a title first narrows every other tag to that title's cast.
- **Captions are free text.** Spelling isn't policed, and posts can be edited after publishing.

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

## Sample frames

Sample images come from films believed to be in the public domain in the United States, or from the maintainer's own material. Sources are listed here so each can be verified:

| Frame | Film | Source | Status |
|---|---|---|---|
| | | | |

If you believe a frame is shown in error, please open an issue and it will be removed.

## License

The code is released under the [MIT License](LICENSE). Sample frames are **not** covered by that license and remain under their own terms.

The Capnation name and logo are not licensed for use by others.
