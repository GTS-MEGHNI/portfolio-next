---
name: Meghni
description: A personal site led by a portrait and a large full name, in navy, blue and pale blue.
colors:
  navy: "#0a2a5e"
  blue: "#0b4fc4"
  sky: "#8fb8f5"
  pale: "#e4eefc"
  ink: "#0b1437"
  amber: "#ffd9a8"
typography:
  display:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(44px, 6vw, 116px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(36px, 4.4vw, 60px)"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(28px, 3.3vw, 48px)"
    fontWeight: 750
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.5
---

# Design

## Overview
The page introduces a person, not a list of jobs. The name and the portrait carry the first screen. Everything after it is a few large first-person statements.

## Colours
- **Navy** is the ground for the hero and contact, and matches the suit in the portrait.
- **Pale** is for the button on hover and the scrollbar track.
- **White** is the ground for "What I do" and "My journey", which read as one area.
- **Blue** is for the scrollbar and the navy button on hover. It is not a section colour.
- **Sky** is for hairlines on navy. **Amber**, taken from the light in the portrait, is only for selected text.
- Text is white on navy and blue, and ink on white.

## Type
Archivo in one family, with Noto Kufi Arabic on the Arabic page. Arabic text has no negative letter spacing and taller lines. Hierarchy comes from size and weight, never from colour, capitals or labels above headings.

## Layout
- Side padding is `--spacing-gutter`, vertical section padding is `--spacing-section`.
- Sections are full-width colour bands. No cards, shadows, gradients or rounded corners.
- "My journey" is four chapters, with the title and period in the first third and the text in the other two. Wide space (up to 144px) alone separates them: no lines, markers or drawings.
- "What I do" is a grid with 1px lines, three columns wide, then two, then one. The last cell is white like the others: a question, one sentence, then the button across the full width of the cell.
- Columns wrap to one on small screens.

## Links
Underlined at 2px, thicker on hover. Navigation links are underlined on hover only. Focus is a 3px outline in the text colour.

## Button
"Contact me" is the main button, in the hero and in the last cell of "What I do": a plain rectangle, white with navy text on navy (pale on hover), and navy with white text on white (blue on hover). It leads to the contact section. Beside it in the hero, the CV download has the same size with a white outline and no fill.

## Avoid
Tables of dates and job titles, process diagrams, statistics blocks, slogans, icons used as decoration.
