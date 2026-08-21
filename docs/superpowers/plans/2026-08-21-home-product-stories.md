# Home Product Stories Implementation Plan

> **For agentic workers:** Implement task-by-task.

**Goal:** Replace dry homepage about blocks with two rich product stories (candles + toys).

**Architecture:** Data in `home.json` → Nunjucks markup in `index.njk` → `.home-story` CSS.

**Tech Stack:** Eleventy, Nunjucks, existing site CSS/palette.

## Global Constraints

- Use opt WebP thumbs; no carousel changes; keep old cream previews commented out
- Do not commit unless asked

---

### Task 1: Data
- [ ] Add `stories.candles` / `stories.toys` to `src/_data/home.json`

### Task 2: Markup
- [ ] Replace about sections in `src/index.njk` with bridge + two `.home-story` blocks

### Task 3: Styles
- [ ] Add `.home-story` collage/layout/CTA styles in `css/style.css`

### Task 4: Verify
- [ ] `npx eleventy` and spot-check homepage
