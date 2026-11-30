# Why hub8 is not split into modules

2026-12-01. The live Blogger template still loads one file: `hub8.js` pinned at
`313e6e23` (theme v312).

The twelve `hub8-NN.js` files here are a mechanical split of that file, built the
same night: 472 top-level statements, largest statement 23,486 bytes, none over
30KB. Total 296,943 bytes across 12 files.

They were tried in the live template and reverted within minutes:

- live: all 12 tags served, zero console errors, no horizontal overflow at 390px
- but the card count went 71 to 87, stable across 9s, 10s and 16s measurements:
  16 extra archive cards, nothing missing
- likely cause: 12 requests delay hub8's start, so the theme's hide-only
  de-duplication pass runs before hub8 builds its rows and misses duplicates

Do not repoint the template at these modules. Also do not repoint it at
`hub8.js` from `main`: that copy is 108,851 bytes and is missing the x7 row code.
The pinned `313e6e23` file is the live one.

If a split is ever wanted again: keep one entry file that loads the modules and
exposes a ready signal the template waits on, instead of twelve separate script
tags.
