# How this site works

Everything you'll normally change is in two places: `_data/` and `_posts/`.
GitHub Pages rebuilds the site about a minute after every commit.

## The two front doors

The home page of häuslair.de (`/`) is the FPV page for clients (`fpv.html`).
Everything about me is under `/me/`: `/me/` is the lobby (`me.html`), two cards, one
to the classic CV and one into a small 3D city you can walk around. The classic CV
lives at `/me/cv/` (`cv.html`). The game also has its own address, `/me/game/`
(`me-game.html`), which opens straight in the city; both pages share
`_includes/lobby.html`. The old addresses `/fpv/` and `/cv/` forward to the
new ones (`old/fpv.html`, `old/cv.html`).

- The four lines on the yellow card are in `_includes/lobby.html`.
- The texts inside the buildings are written by hand in `assets/lobby/lobby.js`
  (the `STATIONS` list at the top). They are not read from `_data/`, so when you
  change something in `_data/`, change it there too.
- `assets/lobby/three.min.js` is the 3D library (three.js r128), served from this
  site so nothing loads from a third party.

## Fill-in boxes

While `show_slots: true` is set in `_config.yml`, every empty spot shows a yellow
dashed box that tells you what goes there. Visitors see them too, so set
`show_slots: false` before you send the link to anyone. Empty spots then just
disappear.

## The four parts

| Part | File |
|---|---|
| Me (tagline, about, interests, next) | `_data/me.yml` |
| School (courses, grades, competitions, roles, work) | `_data/school.yml` |
| Builds | one file per project in `_posts/`, tagged `builds` |
| Drone services (pitch, story, fleet, reel, work) | `_data/drones.yml` |
| "Right now" strip at the top | `_data/now.yml` |

## Add a build

1. Make a folder `assets/projects/<name>/` and put 2–4 photos in it.
   Keep them under about 500 KB each (resize to 1600 px wide).
2. Create `_posts/YYYY-MM-DD-name.md`:

```
---
title: "Name of the build"
tags: [builds]
status: building        # done, building, paused, planning or designed
glyph: "AB"             # 1–4 characters shown when there's no cover photo
summary: "One sentence on what it is."
cover: /assets/projects/name/cover.jpg
cover_alt: "What the cover photo shows, in a few words"   # for search engines and screen readers; without it the title is used
gallery:
  - src: /assets/projects/name/bench.jpg
    caption: First version on the bench
specs:
  - k: Board
    v: ESP32
links:
  - label: Code on GitHub
    url: https://github.com/haeuslerjulius/...
---

What it is, why you built it, what went wrong, what you'd change.
```

## Add a log post

Same as before: `_posts/YYYY-MM-DD-title.md` with `tags: [home]`.
Anything not tagged `builds` shows up in the Log.

## Turnaround photo

Phone on a tripod at chest height, stand on one marked spot, turn about 15°
between shots: 24 photos for a full turn, same light (overcast or indoors).
Crop them all to the same 2:3 frame (e.g. 800 × 1200), name them `01` … `24`
and replace the frames in `assets/me/turn/`. The current frames are WebP
(`01.webp` …), which is about a third of the JPG size. If you copy in JPGs
(`01.jpg` …), delete the old `.webp` files and set `turn_ext: jpg` in
`_data/me.yml`. If you shoot a different number of photos, change `turn_frames`
to match.

While the frames load, the photo shows the first frame, a thin yellow line and
a count ("Loading 12/24"); it starts turning when all of them are there.

It loops like a GIF. Visitors can drag across it (or use the arrow keys) to turn
it by hand, and it starts looping again 2.5 s after they let go. To change the
speed, edit `FRAME_MS` in `assets/js/site.js` (lower is faster).

## What stays where it was

The LEVEL / DOT / HOLD / PORTHOLE experiments (`/level….html`) and every old post
keep their addresses. The review pages (`/reviews/…`) and the client test pages
(`/clients/…`) were removed in December 2026: they showed other companies' names,
logos and Impressum on this domain.

## The websites page

`websites/` is the page that sells websites, at `/websites/`. It stands on its own: plain files, own
fonts and pictures, nothing from `_layouts`. It uses the Impressum and Datenschutz of this site. It is
not linked anywhere, not in the sitemap and marked `noindex`, so only people who get the link see it.

## Preview on your PC (optional)

With Ruby installed: `bundle install`, then `bundle exec jekyll serve`, then open
http://localhost:4000.
