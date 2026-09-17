# Portfolio site: spec first, then build

## One thing to clear up

The Dribbble link is a **design picture**, not a working website. Nobody
published code behind it, so there is nothing technical to copy out of it —
no tools, no settings. What it does give us is the *look*: layout, colours,
type, spacing. That is what I'll turn into a written spec and then build.

Dribbble also blocks automated reading, so I could not open the image myself.
You said you'll send it later — I'll match the spec and the build to it once
it arrives.

## Step 1 — The spec document

I'll write a plain-language spec you can keep or hand to anyone:

- Colour palette with exact values
- Fonts, sizes and weights for headings and body text
- Spacing, corner rounding, shadow style
- Section-by-section layout of every page
- What's built with, in one short section at the end

Saved as a document you can download.

## Step 2 — The site

Pages:

- **Home** — big introduction with your name and what you do, a short intro
  line, and a preview of selected work
- **Work** — your projects, each opening its own detail page
- **About** — your story, skills, experience
- **Contact** — how to reach you, plus your links

Every page gets its own address, its own title and its own social-share text
so each one can be found and shared on its own.

## Placeholder content

Until you send me your real details, I'll fill in clearly marked sample text
and sample project images. Nothing invented will be presented as fact — I'll
list exactly what I need from you: your name, role, project names and
descriptions, images, email and social links.

## Technical notes

- React + TanStack Start (already set up in this project), Tailwind CSS v4
- Colours, fonts and spacing defined once as design tokens in `src/styles.css`
  so the whole site stays consistent
- Routes: `src/routes/index.tsx` (home), `work.tsx`, `work.$slug.tsx`,
  `about.tsx`, `contact.tsx`; shared header/footer in `__root.tsx`
- Project data in a single typed file so it's easy to edit later
- Per-route `head()` metadata for title, description and social preview
- Images generated into `src/assets/` as placeholders, swappable for yours
- No database needed yet; if you later want a contact form that stores or
  emails messages, that's a follow-up step

## What happens after the design image arrives

Once you paste the picture, I'll adjust the spec's colours, type and section
layout to match it, then apply the same to the built pages.
