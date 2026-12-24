# utkarshanand140.github.io

My personal website: robots that stay safe and reliable, and how I got there from electrical engineering.

It is a static site built with [Astro](https://astro.build) and plain CSS, with very little JavaScript. There is no theme and no UI framework.

## Run it

You need Node 22.23.4 or later (the version is in `.nvmrc`).

```bash
npm install
npm run dev
```

Then open http://localhost:4321. `npm run build` checks everything and writes the finished site to `dist/`.

## Add a project

The photo is optional.

```bash
npm run new:project "Project name" path/to/photo.jpg
```

This makes a draft in `src/content/work/` with hints to fill in. Drafts show up only in the local preview. The build stops if a published project is unfinished or a photo has no description.

## Where things are

- `src/data/journey.ts`: the story on the front page
- `src/data/profile.ts`: study, papers, patents, awards and links
- `src/content/work/`: one folder per project
- `src/content/writing/`: one folder per article
- `src/styles/print.css`: the paper version of every page
- `scripts/`: the project generator and the source of the link-preview picture

[AGENTS.md](AGENTS.md) has the design decisions, content rules and working notes.
