---
name: "Meral Sovereign Harvest"
description: "A prestigious, trustworthy B2B international food export design system balancing agricultural authenticity with global trade competence."
---

## Overview

Meral Exports & Imports Pvt. Ltd. is an international food export and import house headquartered in Kochi, Kerala, India, connecting quality Indian products with global markets. The brand presence conveys unwavering trade credibility, pristine food provenance, and uncompromising supply-chain discipline.

The visual direction unites **Editorial Prestige** with **Corporate Precision** in the **Spice Coast & Terracotta** palette, harmonized with the Meral logo green:
- Deep Kerala Forest (`#00391C`) and Meral Logo Emerald (`#1D6C3F`) ground the identity in natural botanical heritage.
- Roasted Terracotta (`#A64B2A`) and Warm Apricot (`#F0C4A8`) provide earthy spice-trade accentuation for calls to action and dark-surface highlights.
- Warm Alabaster (`#FAF7F2`), Stone (`#F0EAE1`), and Espresso Charcoal (`#1D1B1A`) maintain high-contrast editorial legibility.
- Elegant editorial serif headlines (**Cormorant Garamond**) communicate heritage and authority, paired with clean, modern sans-serif body and navigation typography (**Manrope**).

---

## Colors

The **Spice Coast & Terracotta** palette pairs Deep Kerala Forest (`#00391C`) and Meral Logo Emerald (`#1D6C3F`) with Roasted Terracotta (`#A64B2A`), Warm Apricot (`#F0C4A8`), Warm Alabaster (`#FAF7F2`), and Espresso Charcoal (`#1D1B1A`).

- **Primary (`#00391C`):** Deep Kerala Forest for primary headings, actions, and dark architectural sections.
- **Secondary (`#1D6C3F`):** Meral Logo Emerald for eyebrows, interactive states, and botanical highlights.
- **Accent (`#A64B2A`):** Roasted Terracotta for signature CTAs and trade route highlights (`on-accent: #FFFFFF`).
- **Gold Light (`#F0C4A8`):** Warm Apricot for high-contrast highlights on dark forest surfaces.
- **Surface (`#FAF7F2`):** Warm Alabaster for spacious, tactile public surfaces.

```yaml
colors:
  accent: "#A64B2A"
  on-accent: "#FFFFFF"
  forest-deep: "#00391C"
  on-forest-deep: "#FAF7F2"
  gold-light: "#F0C4A8"
  gold-muted: "#E8DDD0"
  white: "#FFFFFF"
  charcoal: "#1D1B1A"
  slate-muted: "#5E5751"
  border-subtle: "#E2D9CE"
  light:
    primary: "#00391C"
    on-primary: "#FFFFFF"
    secondary: "#1D6C3F"
    on-secondary: "#FFFFFF"
    surface: "#FAF7F2"
    on-surface: "#1D1B1A"
    surface-container: "#F0EAE1"
    surface-container-low: "#F5F0E8"
    surface-container-high: "#E6DFD5"
    outline: "#5E5751"
    outline-variant: "#E2D9CE"
  dark:
    primary: "#8AD7A1"
    on-primary: "#00391C"
    secondary: "#F0C4A8"
    on-secondary: "#00391C"
    surface: "#00210E"
    on-surface: "#FAF7F2"
    surface-container: "#00391C"
    surface-container-low: "#002C15"
    surface-container-high: "#0D4A29"
    outline: "#A3ACA4"
    outline-variant: "#1D6C3F"
```

---

## Typography

A distinguished dual-font system combines **Cormorant Garamond** for high-impact editorial display titles, hero statements, and section headings with **Manrope** for navigation, body paragraphs, product categories, and buttons.

```yaml
typography:
  display-xl:
    fontFamily: "Cormorant Garamond"
    fontSize: 64px
    fontWeight: 600
    lineHeight: 70px
    letterSpacing: -0.5px
  display-xl-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 54px
    letterSpacing: -0.4px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.2px
  display-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 38px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.2px
  display-md-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.4px
  label-md:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.8px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 1.2px
```

---

## Layout & Spacing

Public pages deploy a spacious, editorial 12-column grid capped at `1320px` max width with generous `24px–32px` gutters and `96px` vertical section rhythm. Avoid excessive rounded cards, crowded layouts, or unnecessary borders.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 72px
  section-lg: 96px
  page-margin: 32px
```

---

## Elevation & Depth

Visual hierarchy is communicated through generous whitespace, subtle tonal surface step-downs (`light-surface` to `light-surface-container-low` and `white`), and restrained hairlines (`border-subtle`). Avoid heavy drop shadows, neon glows, or unnecessary gradients.

---

## Shapes

Shapes are architectural and restrained: crisp rectangles with minimal corner rounding (`2px`–`6px`) for editorial photography, buttons, and structured containers. Avoid overly pill-heavy or bubbly rounded cards.

```yaml
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
```

---

## Motion & Micro-interaction

Micro-interactions feel calm, measured, and editorial. Hover transitions utilize smooth ease-out curves (200ms–350ms) for subtle image scale, link underlines, and button fills. `prefers-reduced-motion` is strictly respected.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

---

## Voice & Content Strategy

- **Tone of Voice:** Authoritative, transparent, international, and understated. Speak directly to global procurement officers, distributors, and retail partners.
- **Terminology:** Use authentic trade and food-export terms without fabricating certifications, years of experience, production capacities, or numerical statistics.
- **Action Labels:** Clear, outcome-oriented phrases: `Explore Our Business`, `Partner With Us`, `Let's Connect`, `Start a Conversation`, `Explore More`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
