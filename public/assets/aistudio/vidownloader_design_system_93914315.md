---
name: "Vidownloader Design System"
description: "Dark-mode, RTL-first glassmorphic design system for Vidownloader, pairing deep navy surfaces with electric indigo-to-cyan gradient accents and geometric Arabic typography."
---

## Overview

Vidownloader is a modern, high-speed multi-platform video downloader designed for Arabic-speaking users (`dir="rtl"`). The aesthetic blends **Dark Glassmorphism** with **Technical Precision**: deep navy-charcoal canvases (`#0A0E17`), elevated translucent cards (`#131A2A`) framed by crisp 1px borders (`#1F2937`), and vibrant electric indigo-to-cyan (`#6366F1` to `#06B6D4`) gradient accents for primary actions and active states.

## Colors

The palette anchors on the user-specified deep navy surface (`#0A0E17`), elevated card surface (`#131A2A`), subtle border (`#1F2937`), and electric indigo (`#6366F1`) to cyan (`#06B6D4`) brand gradient. Functional foreground pairs (`on-*`) use high-contrast tonal steps to exceed WCAG AA legibility on dark surfaces.

- **Brand Gradient:** `electric-indigo` (`#6366F1`) to `electric-cyan` (`#06B6D4`) for primary download CTAs, active tabs, and logo marks.
- **Surfaces:** `surface` (`#0A0E17`) for the page canvas, `surface-card` (`#131A2A`) for glassmorphic cards, and `surface-elevated` (`#181B25`) for nested rows and inputs.
- **Semantic Status:** `success` (`#003824`) paired with `on-success` (`#4EDEA3`) for the "بدون علامة مائية" (No Watermark) verification badge.

```yaml
colors:
  electric-indigo: "#6366F1"
  electric-cyan: "#06B6D4"
  surface: "#0A0E17"
  on-surface: "#EEF0FE"
  on-surface-muted: "#A8ABB7"
  surface-card: "#131A2A"
  on-surface-card: "#EEF0FE"
  surface-elevated: "#181B25"
  on-surface-elevated: "#DFE2EF"
  outline: "#1F2937"
  outline-subtle: "#2C303A"
  primary: "#494BD6"
  on-primary: "#FFFFFF"
  primary-container: "#1000A9"
  on-primary-container: "#E1E0FF"
  secondary: "#00687A"
  on-secondary: "#FFFFFF"
  success: "#003824"
  on-success: "#4EDEA3"
  error: "#BA1A1A"
  on-error: "#FFDAD6"
```

## Typography

**Cairo** is used across all Arabic headlines and body copy for its geometric clarity, balanced proportions, and crisp rendering in RTL layouts. **JetBrains Mono** handles URLs, file sizes, durations, and resolution metrics with `tabular-nums` alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Cairo"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 60px
    letterSpacing: 0px
  display-lg-mobile:
    fontFamily: "Cairo"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 42px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Cairo"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Cairo"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Cairo"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Cairo"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Cairo"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Cairo"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Cairo"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Cairo"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Cairo"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The desktop interface uses a centered **12-column grid** (`max-w-7xl`, 1280px) with `dir="rtl"` set on `<html>` so all navigation, cards, inputs, and action rows flow naturally from right to left. Generous vertical rhythm separates the hero downloader, active preview card, 3-step guide, and 4-column feature grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Depth is achieved through **Glassmorphic Tonal Layering** and crisp **1px Low-Contrast Outlines** (`#1F2937`). Primary interactive surfaces (such as the hero URL bar and primary download CTA) feature subtle electric indigo-to-cyan ambient glows rather than heavy drop shadows.

## Shapes

Modern geometric radii balance approachability with technical precision: pill shapes (`9999px`) for platform badges, status chips, and history pills; `16px` (`lg`) for glassmorphic cards; and `12px` (`md`) for nested input bars, buttons, and quality rows.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp and immediate. Hovering over quality rows or platform badges triggers a subtle 150ms border-color and surface shift, while primary gradient buttons lift slightly (`-translate-y-0.5`). All motion respects `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, confident, and helpful in Modern Standard Arabic (فصحى مبسطة) suited for tech-savvy Arab creators and everyday users.
- **Action Labels:** Clear Arabic verbs ("تحميل", "لصق", "تنزيل", "انسخ الرابط").
- **Numbers & Units:** Always use `tabular-nums` and standard Latin digits for resolutions (`4K`, `1080p`, `720p`), durations (`04:15`), and file sizes (`42 MB`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
