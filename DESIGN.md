---
name: InterviewPrep AI
description: Resume-built interview questions on a graphite studio stage, where a cloud of lavender light takes the form of each question.
colors:
  stage-ground: "#15181d"
  stage-high: "#454c57"
  stage-mid: "#2b3038"
  stage-floor: "#121418"
  panel: "#1b1f25"
  lift: "#232830"
  ink: "#0b0d10"
  chalk: "#f4f5f7"
  graphite-well: "#121519"
  graphite-rule: "#262b33"
  graphite-edge: "#353b45"
  graphite-muted: "#4d5562"
  graphite-quiet: "#8a919d"
  graphite-secondary: "#a7adb8"
  graphite-body: "#bfc4cc"
  graphite-soft: "#d4d8de"
  graphite-strong: "#e6e8ec"
  lumen: "#c9b3ff"
  lumen-deep: "#a68cf5"
  lumen-mid: "#b49df8"
  lumen-text: "#d8c8ff"
  lumen-well: "#1b1726"
  lumen-ring: "#3a3054"
  score-strong: "#6fd3a0"
  score-solid: "#e2c48c"
  score-building: "#ec9a62"
  score-rework: "#f0717a"
  light-room-card: "#f6f7f8"
  light-room-text: "#3d434c"
  light-room-muted: "#4a5059"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 4.6vw, 4.5rem)"
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 116"
  display-hero:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 4.2vw, 4.75rem)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 116"
  display-max:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 7vw, 6rem)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 116"
  headline:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 116"
  headline-mobile:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 116"
  question:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 300
    lineHeight: 1.375
  question-mobile:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 300
    lineHeight: 1.375
  title:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 300
    lineHeight: 1.25
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 116"
  numeral:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 300
    lineHeight: 1
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 112"
  body-list:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'tnum'"
  body-compact:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  small-tight:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.375
  label:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 110"
  label-micro:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "10.5px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 110"
rounded:
  hairline: "1px"
  sm: "2px"
  md: "3px"
  lg: "4px"
  xl: "6px"
  2xl: "8px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  3xl: "40px"
  section: "96px"
  section-wide: "128px"
components:
  button-primary:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.ink}"
    typography: "{typography.body-compact}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
  button-primary-lg:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "48px"
  button-secondary:
    backgroundColor: "rgba(255,255,255,0.03)"
    textColor: "{colors.chalk}"
    typography: "{typography.body-compact}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "rgba(255,255,255,0.09)"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-body}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "32px"
  button-danger:
    backgroundColor: "rgba(255,255,255,0.02)"
    textColor: "{colors.score-rework}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  chip:
    backgroundColor: "rgba(0,0,0,0.30)"
    textColor: "{colors.graphite-body}"
    typography: "{typography.body-compact}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
  chip-active:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.ink}"
  badge:
    backgroundColor: "rgba(0,0,0,0.30)"
    textColor: "{colors.graphite-soft}"
    typography: "{typography.small-tight}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  input:
    backgroundColor: "rgba(0,0,0,0.30)"
    textColor: "{colors.chalk}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
    height: "44px"
  card:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.lg}"
    padding: "24px"
  nav-item:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-secondary}"
    typography: "{typography.body-compact}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
  nav-item-active:
    backgroundColor: "rgba(255,255,255,0.07)"
    textColor: "{colors.chalk}"
  feature-card:
    backgroundColor: "{colors.light-room-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "20px"
  gap-mark:
    backgroundColor: "rgba(201,179,255,0.12)"
    textColor: "{colors.lumen-text}"
    rounded: "{rounded.sm}"
    padding: "2px 4px"
---

# Design System: InterviewPrep AI

## Overview

**Creative North Star: "The Studio Stage"**

The product is a dim graphite room lit from the upper right, cut by slow diagonal shafts of light. On that stage a cloud of lavender points reads a resume and takes the form of the interview: a page, a target, a question mark, an answer, a check. Everything else in the system is the studio around that performance: thin, wide capital letters for the names of things, quiet normal-width text for reading, hairline rules, square-ish corners, and smoked wells that let the beams show through.

Density is calm. The landing page runs at Persuade pace with full-height sections and generous air; the app runs the same world at Operate speed, with a quieter beam layer, a smoked sidebar, and cards that are panels of slightly lighter graphite ringed by a hairline. One room breaks the dark: the features section is a light grey "light room" with white square numbered cards over a rolling ribbon of points.

The world rejects the AI-tool default of a centred glowing headline over glass feature cards, and it replaced a costumed broadcast-graphics world (navy, gold, skewed tabs, wipes). Light is the only ornament here; colour is reserved for meaning.

**Key Characteristics:**
- A graphite stage with a fixed, slowly drifting layer of diagonal light beams.
- Lavender light as the only hue; the four score colours appear only for scores and status.
- Archivo Variable on its width axis: thin extended caps for display, tracked small caps for captions, plain text for reading.
- Corners of 2 to 8px, hairline rings of white at 7 to 14% alpha, no heavy borders.
- Motion is a focus pull: things arrive from blur to sharp with an exponential ease-out.

## Colors

A near-monochrome graphite room with one cool light source (lavender) and a four-step warm-to-cool score scale held strictly to scores and status.

### Primary
- **Lavender Light** (lumen): the only hue on the stage. Focus outlines, caret, text selection, the active-nav dot, icons inside chips and cards, the progress fill, filled `[ADD: ...]` gaps, the hero caption's state label, and the particles themselves. The brand scale (lumen-deep, lumen-mid, lumen-text, lumen-well, lumen-ring) supplies tinted wells and readable lavender text on dark.

### Secondary
- **The Score Scale**: Mint (score-strong), Sand (score-solid), Ember (score-building), Flare (score-rework). Scores of 7.5 and up are mint, 5 and up sand, 3 and up ember, below that flare. Mint doubles as success and completed steps, sand as warning, flare as error and destructive actions. They never decorate.

### Neutral
- **Stage Ground** (stage-ground): the body background and base colour under the stage gradient.
- **Stage Light / Mid / Floor** (stage-high, stage-mid, stage-floor): the radial lighting of the room, brightest at the upper right.
- **Panel** (panel) and **Lift** (lift): card and raised-surface graphite; cards sit at 90% opacity so the beams read through.
- **Ink** (ink): text on white buttons and light-room cards; selection text.
- **Chalk** (chalk): headline text, primary button fill, active chip fill.
- **Graphite scale** (graphite-well to graphite-strong): wells and rules at the low end, quiet/secondary/body text at the high end. Secondary copy sits at graphite-secondary; captions at graphite-quiet. The Tailwind scale is still named `navy` in code; it holds graphite values.
- **Light Room** (light-room-card, light-room-text, light-room-muted): the white square cards and their text in the features section only.

### Named Rules
**The One Light Rule.** Lavender is the only hue that may appear for identity, emphasis or wayfinding. Categories are told apart by icon and name on one smoked chip style, never by colour; difficulty is a lavender opacity ramp (30%, 55%, 80%, full with a glow).

**The Scores Only Rule.** Mint, sand, ember and flare mean a score or a status. If a colour does not answer "how good is this" or "did it work", it is lavender or graphite.

## Typography

**Display Font:** Archivo Variable (with Archivo, ui-sans-serif, system-ui)
**Body Font:** Archivo Variable (same family, normal width)

**Character:** One family worked on its axes. Display is pulled wide and thinned to weight 300 at 116% width in uppercase, like studio lettering on a wall; captions are small uppercase at 110% width and weight 500, tracked 0.06em; reading text stays at normal width. Numerals are tabular throughout and display numerals are thin at 112% width.

### Hierarchy
- **Display Max** (300, clamp(2.6rem, 7vw, 6rem), 1): the single closing word on the landing page and the How-it-works stage title.
- **Display Hero** (300, clamp(2.4rem, 4.2vw, 4.75rem), 1): the two hero words that trade focus either side of the stage.
- **Display** (300, clamp(2.2rem, 4.6vw, 4.5rem), 1.02): landing section headlines, two short lines. Step titles in How it works use clamp(2rem, 3.4vw, 3.25rem).
- **Headline** (300, 40px, 1.02; 28px on mobile): app page titles in caps display, with a hairline under the header block.
- **Question** (300, 28px, 1.375; 22px on mobile): a question shown as content, in sentence case and light weight, never caps.
- **Title** (300 caps display, 17px): card titles in the app, led by a 16px lavender icon. Empty-state titles use 20px.
- **Numeral** (300, 2.25rem, 112% width): stat figures and scores. Scores scale to 3rem and 4.5rem.
- **Body List** (400, 17px, 1.625): FAQ questions and step descriptions.
- **Body** (400, 15px, 1.625): page descriptions, answers, inputs. Keep reading measure at 68ch.
- **Body Compact** (400–500, 14px): nav items, buttons, chips.
- **Small** (13px) and **Small Tight** (12px): secondary lines, hero caption, badges, light-room card copy.
- **Label** (500 caps, 11px, 0.06em, 110% width): captions, sub-score names, metadata lines.
- **Label Micro** (500 caps, 10.5px): the live/demo state, step numbers, inline state labels.

### Named Rules
**The Thin Caps Rule.** Display caps are always weight 300 at 116% width, whatever weight class the markup carries. Bold wide caps are not this world.

**The Read Plainly Rule.** Anything meant to be read as a sentence (questions, answers, descriptions) is sentence case at normal width. Caps are for names and captions.

## Layout

The landing page is a full-bleed stage with content held to a 1440px container (20px side padding, 32px from 640px). Sections breathe at 96px vertical padding, 128px from 640px. Compositions are asymmetric on a 12-column grid: How it works pairs a 5-column scrolling step list with a 7-column sticky particle stage; the light room places its content in columns 7 to 12, right-aligned; FAQ splits 5/7. The hero is a full-height stage with the particle box at the centre (42svh on phones, up to 68svh on desktop) and a bottom band above a hairline holding chips, the one-line promise and the two actions.

The app is a 256px smoked sidebar fixed at the left from 1024px, a 56px smoked top bar with a drawer below that, and a content column capped at 72rem with 16/24/40px padding. Page headers end in a hairline rule with 32px below. Cards pad 20px, 24px from 640px; groups gap 8 to 16px.

On desktop the How-it-works steps are scroll-driven against the sticky stage; below 1024px each step stacks with its own compact 260px stage and reveals on scroll.

## Elevation & Depth

Depth comes from light and smoke more than shadow. The room itself is lit (radial gradient plus a fixed beam layer); panels are slightly lighter graphite at 90% opacity with a 1px inner top highlight; sidebars and scrolled headers are smoked glass (black at 62% with a 14px backdrop blur). Shadows are long, soft and dark, falling well below the element, never offset hard.

### Shadow Vocabulary
- **Card** (`box-shadow: 0 1px 0 rgba(255,255,255,0.035) inset, 0 12px 32px -18px rgba(0,0,0,0.7)`): every Card at rest.
- **Lift** (`box-shadow: 0 1px 0 rgba(255,255,255,0.05) inset, 0 24px 48px -20px rgba(0,0,0,0.8)`): toasts, the mobile drawer.
- **Glow** (`box-shadow: 0 10px 30px -12px rgba(201,179,255,0.55)`): the primary button on hover only.
- **Light-room card** (`box-shadow: 0 20px 40px -24px rgba(0,0,0,0.45)`): white feature cards.

### Named Rules
**The Lit Room Rule.** Depth is light falling into a room: beams, a lit corner, smoked wells. Shadows are soft and below; lavender glow appears only on state (hover, active dot, the Expert difficulty dot, the progress fill).

## Shapes

Square-ish and drafted. Corners run 2px (buttons, chips, inputs, fields, alerts, light-room cards), 3–4px (cards), 6–8px (toasts, rare containers). Full rounding is reserved for progress tracks, live dots and the active-nav dot. Edges are hairline rings in white at 7% (cards, rules), 10–12% (wells, quiet chips), 14% (inputs, chips) and 25% (secondary button), never solid borders. The recurring silhouette is the wireframe box: a square inside a square joined at the corners, with a faint inner grid. It frames the particle stage and sits behind empty states at 7% white.

**Logo.** The mark is the user's own: a cream (#efeae0) line-drawn two-peak mountain under an orange (#e0682f) sun dot, on a deep green (#1d3029) tile with a 7.5/32 corner radius and a cream outline. The wordmark is sentence-case "InterviewPrep AI" in Archivo at medium weight and normal width, in one colour. The mark's green and orange belong to the logo only and never enter the interface palette. The same mark is the favicon.

## Components

### Buttons
Solid white for the next action, outlined smoke beside it.
- **Shape:** gently squared (2px), heights 32 / 40 / 48px.
- **Primary:** chalk fill, ink text, medium weight; hover goes to pure white with a lavender glow; active scales to 0.98.
- **Secondary:** white at 3% with a 25% white inner ring; hover raises fill to 9% and ring to 45%.
- **Ghost:** graphite text, no fill; hover adds white at 6%.
- **Danger:** flare text on a flare 35% ring.
- **Focus:** 1.5px lavender ring offset 2px from the ground. All transitions 200ms on colour, shadow and transform.

### Chips
- **Style:** black at 30% with a white 14% inner ring, graphite text, 2px corners; icons inside are lavender or quiet graphite.
- **State:** active (pressed) chips fill chalk with ink text. Every question category uses this one chip style. Badges are the small non-interactive form (12px text, lavender icon).

### Cards / Containers
- **Corner Style:** 4px.
- **Background:** panel at 90% over the stage.
- **Shadow Strategy:** Card shadow (see Elevation).
- **Border:** white 7% inner ring.
- **Internal Padding:** 20px, 24px from 640px. Answers and sample-answer wells nest as black 30% wells with a 10% ring.

### Inputs / Fields
- **Style:** black 30% well, white 14% inner ring, 2px corners, 15px text, 44px tall.
- **Focus:** ring thickens to 1.5px lavender; hover ring rises to 25%.
- **Error / Disabled:** errors use the flare alert; disabled controls drop to 50% opacity.

### Navigation
- **App sidebar:** smoked, 256px; items are 14px graphite with an 18px icon, active items get white 7% fill, a 10% ring, a lavender icon and a glowing lavender dot at the right. The three workflow steps show their number in an 18px square (mint when done, lavender when active).
- **Landing header:** transparent over the hero, smoked with a hairline once scrolled; 13px section links; ghost and primary small buttons. Mobile menu lists sections in caps display at 24px.

### Alerts and Toasts
Information is a smoked well with a lavender icon; warning, error and success use sand, flare and mint at 7–8% fill with a 30–35% ring. Toasts are smoked pills (8px) that focus-pull in at the bottom left.

### Score
A thin wide numeral over ten rising bars (5px wide, 6 to 15px tall) lit in the score colour, unlit bars white at 10%. Sub-scores are a caps label, a 4px bar and a figure.

### Particle Stage (signature)
A canvas cloud of additive lavender and white sprites inside the wireframe box, morphing between six forms: cloud, resume, focus, question, answer, check. It auto-cycles in the hero, is scroll-driven in How it works, returns while questions generate, and sits unboxed and softened behind the closing section. Outside compact use, the pointer parts the light: points within about 96px are pushed aside and brighten, easing in and out. Easing is time-based, so the form settles at any frame rate. It stops when off screen or hidden; reduced motion gets the settled frame.

### Dot Wave (signature)
The light room's floor: a ribbon of white points rising from the lower left and fanning open to the right as a slow wave, over a vertical grey gradient (#30353d to #a3a9b1). Draws only while visible; reduced motion gets one still frame. White square numbered cards (01–04) sit on it.

### Motion
Everything arrives by focus pull: opacity from 0 and blur from 6–14px to sharp, with a small rise, on cubic-bezier(0.16, 1, 0.3, 1). Route changes 550ms, page blocks stagger by 60ms, list items cascade by 45ms, scroll reveals 900ms, section headlines blur in and out across the viewport where scroll timelines exist. Beams drift over 28s. Under reduced motion, beams stop, focus pulls become 200ms fades, and the canvases hold still.

Small responses: cards catch a soft lavender light (7% alpha, 380px radius) where a mouse pointer is (`.spot`, set by Card); forward arrows lean 3px toward their action on hover; a 1px lavender hairline under the landing header fills with page scroll where scroll timelines exist (`.scroll-progress`). Figures use `.num` (weight 300, 112% width, tabular).

## Do's and Don'ts

### Do:
- **Do** put every new screen on the stage (`stage`, or `stage stage-quiet` inside the app) so the beams and lit corner carry through.
- **Do** keep lavender (#c9b3ff) as the only accent: focus, selection, active state, icons, gaps.
- **Do** use the score scale (#6fd3a0, #e2c48c, #ec9a62, #f0717a) for scores and success/warning/error only.
- **Do** set display text as thin extended caps (weight 300, 116% width) and reading text in sentence case at normal width.
- **Do** draw edges as white hairline rings at 7–14% alpha, with corners of 2–8px.
- **Do** pair a white solid primary with an outlined smoked secondary.
- **Do** bring content in by a blur-to-sharp focus pull on cubic-bezier(0.16, 1, 0.3, 1), and give every animation a reduced-motion path.
- **Do** show metadata (a date, a step) after a title, never stacked above it.

### Don't:
- **Don't** colour-code categories or decorate with the score colours.
- **Don't** use bold or extra-bold display type or numerals; the world's numerals are thin at 112% width.
- **Don't** use large radii, pill buttons or solid opaque borders.
- **Don't** fall back to a centred glowing headline over glass feature cards.
- **Don't** bring back the broadcast costume: navy and gold, skewed tabs, wipes.
- **Don't** add a small caps label stacked above a headline as a kicker.
- **Don't** invent ratings, usage numbers or testimonials to fill a stat slot.
