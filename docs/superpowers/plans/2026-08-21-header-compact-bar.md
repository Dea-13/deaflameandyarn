# Compact Header Implementation Plan

> **For agentic workers:** Implement task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the oversized header logo bar with a compact ~80px brand bar across all Eleventy pages.

**Architecture:** Shared `nav.njk` + CSS in `style.css` / `responsive.css`. No new assets. Preserve pink accent `#fc95c4` and existing header_bg / home banner backgrounds.

**Tech Stack:** Nunjucks partials, Bootstrap navbar markup, site CSS.

## Global Constraints

- Logo visual width ~130px desktop, ~100px mobile
- No sticky header
- Do not edit legacy HTML outside Eleventy `src/`
- Do not commit unless user asks

---

### Task 1: Nav markup

**Files:** `src/_includes/partials/nav.njk`

- [ ] Set logo `width="130"`, add class `site-logo`, remove `loading="lazy"` (above-fold)
- [ ] Keep existing nav links / active states

### Task 2: Desktop styles

**Files:** `css/style.css`

- [ ] Compact `.navbar` padding; align brand + nav in one row
- [ ] Style `.site-logo` max-height / width
- [ ] Tighten nav-link size/spacing; keep active/hover `#fc95c4`

### Task 3: Responsive fixes

**Files:** `css/responsive.css`

- [ ] Replace `.navbar-brand { width: 60% }` with compact logo rules at mobile breakpoints
- [ ] Ensure toggler + menu still usable

### Task 4: Verify

- [ ] `npm run build`
- [ ] Spot-check `_site` header height / logo size on candles + index
