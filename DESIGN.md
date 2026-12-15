---
name: InterviewPrep AI
description: Resume-built interview questions, reviewed like a third-umpire ball-tracking broadcast.
colors:
  stadium: "#0a1430"
  pavilion: "#081029"
  panel: "#101c40"
  lift: "#16244f"
  field: "#0c1736"
  hairline: "#1c2a55"
  rule: "#2b3b6c"
  muted-ink: "#a2acce"
  placeholder: "#7b88ae"
  reading-ink: "#d5dbed"
  crease: "#f5f7fb"
  umpire-gold: "#f5b700"
  umpire-gold-hover: "#ffc61a"
  pitch: "#3fa34d"
  pitch-deep: "#2e7d3a"
  pitch-light: "#7fd08a"
  ball: "#e23b3b"
  ball-light: "#ff7a7a"
  verdict-building: "#ff9a3d"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "76px"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 66"
  headline:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 72"
  title:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 72"
  numeral:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 70"
  body:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'tnum'"
  label:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 72"
rounded:
  sm: "2px"
  DEFAULT: "4px"
  md: "6px"
  lg: "8px"
spacing:
  page-x-mobile: "16px"
  page-x-tablet: "24px"
  page-x-desktop: "40px"
  cell: "20px"
  stack: "24px"
components:
  button-primary:
    backgroundColor: "{colors.umpire-gold}"
    textColor: "{colors.stadium}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.umpire-gold-hover}"
  button-primary-lg:
    backgroundColor: "{colors.umpire-gold}"
    textColor: "{colors.stadium}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.crease}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.lift}"
  button-ghost:
    textColor: "{colors.reading-ink}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  card:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.lg}"
    padding: "{spacing.cell}"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.crease}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
    height: "44px"
  chip:
    backgroundColor: "{colors.field}"
    textColor: "{colors.reading-ink}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  chip-selected:
    backgroundColor: "{colors.crease}"
    textColor: "{colors.stadium}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  nav-item:
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
  nav-item-active:
    backgroundColor: "{colors.crease}"
    textColor: "{colors.stadium}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
  toast:
    backgroundColor: "{colors.crease}"
    textColor: "{colors.stadium}"
    padding: "12px 16px"
---

# Design System: InterviewPrep AI

## Overview

**Creative North Star: "The Third Umpire Review"**

A floodlit night match seen through DRS broadcast graphics. Every question is tracked back to the resume line it was bowled from, and every practice answer gets a verdict. The ground is stadium navy under a cool pool of floodlight with faint crease rules every 56px; content sits on flat, opaque broadcast panels; type speaks in two widths of one family, condensed heavy caps for anything the broadcast would caption and normal width for anything the candidate reads.

Density is Operate-grade inside the app (sidebar, page header, panels) and spacious on the landing page, but the same world and motion carry through both. Motion is broadcast grammar: hard wipes between routes, panels that cut in on a slanted edge, numerals that count up, a ball path that draws to the stumps. Everything has a finished first frame and a reduced-motion path.

The owner rejected "advertisement-like pop-up" overlays: no score-bug strip over the hero, no stamped verdict boxes or lower-third boxes laid over the pitch. Broadcast panels belong in the flow of the page, not floating over the signature graphic.

**Key Characteristics:**
- Dark stadium ground with flipped tonal scales: low steps are the deepest tints, high steps the brightest text.
- Umpire gold for the primary action; crease white for selected and active states.
- Pitch green, ball red and orange-gold as a verdict scale, never as decoration.
- Archivo Variable at 66-78% width in caps for captions, titles and numerals; 100% width for reading.
- Slanted cuts and skewed tabs as the only ornamental geometry.
- Tabular numerals everywhere.

## Colors

A night palette: deep navy ground and panels, crease-white type, one gold action colour and a three-colour match vocabulary of pitch green, ball red and gold.

### Primary
- **Umpire Gold** (umpire-gold): the primary button, the skewed tab on page titles and the active nav item, focus outlines, text selection, the caret, progress fills, the "AI" in the wordmark and one highlighted phrase in the hero headline. Hover lifts to **Umpire Gold Hover** (umpire-gold-hover).

### Secondary
- **Pitch Green** (pitch): confirmed and done. Completed running-order steps, the Live mode badge, "Strong" verdicts. **Pitch Deep** for icons on crease-white toasts; **Pitch Light** for icons on navy.

### Tertiary
- **Ball Red** (ball): the tracked path and ball in the review graphic, the "From" tag on a resume-line chip, error toasts and "Rework" verdicts. **Ball Light** for red text on navy.
- **Verdict Orange** (verdict-building): only the "Building" step of the score scale.

### Neutral
- **Stadium Navy** (stadium): page ground, also used as ink on gold and crease surfaces.
- **Pavilion** (pavilion): the app sidebar and mobile top bar, a step darker than the ground.
- **Panel** (panel): cards, secondary buttons, the generating overlay. **Lift** (lift) is panel hover.
- **Field** (field): input, chip and inset wells inside panels.
- **Hairline** (hairline) and **Rule** (rule): card rings and dividers, then input and button rings.
- **Crease White** (crease): headings and primary text; also the fill of selected states and toasts.
- **Reading Ink** (reading-ink), **Muted Ink** (muted-ink), **Placeholder** (placeholder): body copy, secondary copy and input placeholders.

### Named Rules
**The Gold Is For Going Rule.** Gold marks the action to take next and the active-route tab. Selected chips, toggles and the active nav fill are crease white with navy ink, never gold.

**The Verdict Scale Rule.** Green, gold, orange and red are a fixed score scale (75%+ Strong, 50%+ Solid, 30%+ Building, below Rework). Do not use them as category or decorative colour.

**The Flipped Scale Rule.** Every Tailwind hue scale is flipped for dark: `-50` is the deepest tint and `-900` the brightest text. Tinted surfaces use 50/100, rings 200, text 700-900.

## Typography

**Display Font:** Archivo Variable (self-hosted with its width axis), falling back to Archivo, ui-sans-serif, system-ui
**Body Font:** the same family at normal width

**Character:** One family, two widths. Pulled to 66-78% width, extra-bold and uppercase it reads as a broadcast caption; at normal width it is a calm reading face.

### Hierarchy
- **Display** (800, 44px mobile to 76px desktop, line-height 0.9, 66% width, caps): the landing hero headline only.
- **Headline** (800, 30px to 40px, line-height 1, 72% width, caps): page titles beside the gold tab; landing section titles run 36px to 48px at line-height 0.95.
- **Title** (800, 18-24px, 72% width, caps): card titles and step titles, usually with a gold 16px icon.
- **Question** (700, 24-28px, line-height 1.25, 78-88% width, sentence case): an interview question as content. It stays out of caps because the candidate reads it.
- **Numeral** (800, 36px strip, 48px or 72px score, 70% width, tabular): scoreboard cells and the score panel.
- **Body** (400, 15-17px, line-height 1.625, normal width): answers and explanations, capped at 68ch.
- **Label** (700-800, 11-12px, 72% width, 0.02em, caps): panel tags, scoreboard cell labels, DRS row labels, badges.

### Named Rules
**The Two Widths Rule.** Condensed caps for what a broadcast would caption (titles, tags, numerals); normal width for anything read as a sentence. Never set body copy condensed.

**The Metadata Follows Rule.** Dates, step numbers and other metadata in a page header read after the title, never as a label above it.

## Layout

The app is a fixed 256px pavilion sidebar from 1024px up, a sticky 56px top bar with a slide-in drawer below that, and content centred at max 1152px with 16 / 24 / 40px side padding. The landing page runs a max 1280px, 12-column grid: the hero headline spans 5 columns and the review graphic 7, stacked headline-then-pitch on phones so the review sits above the fold. Example rows use a 5:7 split with hairline top rules. Vertical rhythm inside pages is 24px between blocks; panel cells pad 20px by 16px. The ground's crease rules repeat every 56px.

The running order (Upload 1, Generate 2, Mock interview 3) is numbered in the sidebar because the steps are a sequence; numbered squares turn pitch green once done.

## Elevation & Depth

Depth is mostly tonal: stadium ground, then panel, then lift, with hairline rings outlining each panel. Two soft drop shadows add weight to panels and floating layers; gold glow appears only as a hover response.

### Shadow Vocabulary
- **Card** (`0 1px 0 rgba(255,255,255,0.04) inset, 0 8px 24px -12px rgba(0,0,0,0.6)`): every resting panel.
- **Lift** (`0 1px 0 rgba(255,255,255,0.06) inset, 0 18px 40px -16px rgba(0,0,0,0.75)`): toasts, the mobile drawer, the generating overlay, the decision tag.
- **Glow** (`0 10px 28px -10px rgba(245,183,0,0.55)`): primary button on hover only.

### Named Rules
**The No Glow At Rest Rule.** A primary button sits flat at rest. Glow, a 1px lift and a light sweep across its face appear only on hover.

## Shapes

Corners are tight: 2px on buttons and progress tracks, 4px on badges, 6px on inputs, chips and nav items, 8px on cards. The broadcast character comes from slants, not rounding. Panel tags use a 10-12px diagonal cut on one or both ends; page titles, the active nav item, toasts and score segments carry a narrow gold or verdict-coloured tab skewed -12deg; progress fills end on a 4px slant. The landing hero carries a perspective pitch strip and the empty state carries a faint pitch trapezoid at its base.

## Components

### Buttons
Quick and physical.
- **Shape:** tight corners (2px), heights 32 / 40 / 48px, semibold 14-15px normal-width text with an optional 16px icon.
- **Primary:** gold with navy ink.
- **Hover / Focus:** lifts 1px, brightens, gains the gold glow and a white sweep crosses its face over 0.7s; it presses to 98% scale. Focus is a 2px gold ring offset 2px from the stadium ground.
- **Secondary:** panel fill, crease text, rule ring; hover moves to lift. **Ghost:** text only with a faint navy wash on hover. **Danger:** panel fill with a rose ring and text.

### Chips
- **Style:** field fill, a rule ring and reading-ink text, 6px corners.
- **State:** selected is crease white with navy ink and a crease ring (`aria-pressed`); hover moves unselected chips to lift. Count and length pickers use the same selected treatment.

### Cards / Containers
- **Corner Style:** 8px.
- **Background:** panel, with field-coloured insets for nested content.
- **Shadow Strategy:** the Card shadow at rest (see Elevation & Depth).
- **Border:** a 1px hairline ring.
- **Internal Padding:** 20px cells; empty states pad 64px vertically.

### Inputs / Fields
- **Style:** field fill, no border, a 1px rule ring, 6px corners, 15px text, 44px high; placeholders in the placeholder colour.
- **Focus:** the ring thickens to 2px gold. The text caret is gold.

### Navigation
- **App sidebar:** pavilion background, 14px semibold items. Inactive items are muted ink, hovering to a navy wash and crease text. The active item is filled crease white with navy ink, with a gold tab skewed at its left edge. Running-order steps show a numbered 18px square in place of an icon. A mode badge sits at the foot: a caps "Live" (pitch) or "Demo" (gold) tag joined to a field-coloured description.
- **Landing header:** sticky, stadium at 85% with backdrop blur, the logo, section links in muted ink, and a small primary button.
- **Route change:** a navy band with a gold leading edge wipes across the content in 0.6s, then the page clips in from the right and its blocks rise in sequence 60ms apart; lists cascade 45ms apart.

### Scoreboard Strip
The dashboard's stats sit in one panel split into 2 then 4 cells divided by hairlines. Each cell has a 3px accent bar on top, a caps label, a condensed numeral that counts up from zero and a small sub-line. Cells stamp in 70ms apart.

### Score Panel and DRS Rows
A score is a condensed numeral over "/10" above ten skewed segments, lit in the verdict colour and stamped in 40ms apart. A mock-answer verdict is a navy "Decision" tag joined to a cut-ended verdict tag, then four rows: a crease-white caps label block joined to a field-coloured track filled to the sub-score in its verdict colour.

### Ball-Tracking Review (signature)
A perspective pitch in SVG, seen from behind the bowler: an outfield glow, a shaded green strip with stumps and a blue impact zone, a red tracked path that draws to the stumps with the ball riding it, and a pulsing pitching mark where it bounces. The caption (the resume line, then the question it produced) slides in beneath the pitch; nothing is laid over the pitch. The first frame is already finished, the loop pauses off-screen or in a hidden tab, and reduced motion shows the finished frame. A compact version plays inside the portaled generating overlay.

### Toasts
Broadcast lower thirds: a crease-white bar with navy semibold text and a gold (or ball-red for errors) skewed tab, sliding in on the Lift shadow at bottom centre on phones and bottom right from 640px up.

### Answer Placeholders
`[ADD: ...]` gaps in a sample answer render inline as a gold-tinted mark with a gold ring, light gold semibold text and a pencil icon, so a missing fact is visible rather than invented.

## Do's and Don'ts

### Do:
- **Do** set titles, tags and numerals in condensed extra-bold caps (66-78% width) and everything read as prose at normal width.
- **Do** use crease white with navy ink for selected and active fills; keep gold for the next action and the active-route tab.
- **Do** colour scores only with the verdict scale: pitch at 75%+, gold at 50%+, orange at 30%+, ball red below.
- **Do** give every animated element a finished first frame and a reduced-motion path (no route wipe, finished ball path, 0.2s fades).
- **Do** ease entrances with the broadcast curve `cubic-bezier(0.16, 1, 0.3, 1)` and keep them under 0.7s.
- **Do** use tabular numerals for all figures.

### Don't:
- **Don't** lay boxes, verdict panels, score bugs or lower thirds over the ball-tracking pitch; captions go beneath it.
- **Don't** add advertisement-style pop-up overlays to the hero.
- **Don't** give primary buttons a glow at rest.
- **Don't** fill selected chips, toggles or nav items with gold.
- **Don't** use green, gold, orange or red outside their verdict, state or action roles.
- **Don't** set body copy, answers or interview questions in condensed caps.
