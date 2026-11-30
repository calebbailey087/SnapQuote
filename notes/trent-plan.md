# landing.html build plan

Owner: Trent. Status: built in `landing.html` (PRs #7, #9 and #11 merged). Page title and Owner line now match `index.html`.

## Ground rules

- Only `landing.html` changes. No edits to `styles.css`, `data.js`, `CLAUDE.md` or other pages.
- Keep the shared parts exactly as they are: `<link rel="stylesheet" href="styles.css">` in `<head>`, the nav bar markup from `index.html`, and `<script src="data.js"></script>` at the end of `<body>`.
- The page starts like `index.html`: a plain `<h1>` page title ("Why Snap & Quote") with the `Owner: Trent` line (`.page__owner`) right under it, left-aligned, no extra styling. It's the only `<h1>` on the page.
- Page-specific styles go in one small `<style>` block in `<head>`, using only `styles.css` variables (`--color-*`, `--font-*`, `--radius`, `--radius-pill`, `--gutter`, `--max-width`). No new colours or fonts.
- Reuse existing classes where they fit: `.page`, `.page__owner`, `.card`, `.btn`, `.btn--secondary`, `.badge`, `.muted`.
- Feel: clean and simple, like Jobber's landscaping page, in our forest green and cream theme. No copied branding, images or text.
- Copy: short, plain, leads with time and labor saved. No invented features, prices, testimonials or customer names.
- Works at phone width (16px gutter, no horizontal scroll); cards stack on narrow screens.

## Data from data.js

None. `data.js` has production rates and sample quotes, but no plans, prices or page copy, so nothing on this page reads from it. Plan names, prices and features are written into `landing.html` from Trent's brief. `data.js` is still loaded at the end of `<body>` because every page must include it.

## Sections, top to bottom

### 1. Nav bar
Shared markup copied unchanged from `index.html`. No "Try it" is added here, since the nav must stay identical on every page.

### 2. Page title and Owner line
- `<h1>Why Snap &amp; Quote</h1>` as the first line in `<main>`, then `<p class="page__owner">Owner: Trent</p>` right under it. Same markup and styles as `index.html`; left-aligned, no extra styling.

### 3. Headline (hero)
- `<h2>` (styled large inside the card): "Quote on the spot. No waiting on the owner."
- Subheadline: "Crew leads snap a few photos, and Snap & Quote turns them into a priced time estimate in under a minute, using your own production rates."
- Button: **Try it** (filled `.btn`) → `index.html`
- Small line under the button: "Works in English and Spanish"

### 4. Benefits (3 cards side by side)
Short titles plus one sentence each, written from the brief:
1. No more site visits or late-night quoting for the owner.
2. No more underbid jobs that run over hours: prices come from your own production rates.
3. The owner stays in control: approval limits, and a margin view crews can't see.

No buttons.

### 5. How it works (strip of 3 steps)
Numbered steps in a row (stacked on phones), each with a short line:
1. Snap photos
2. Review tasks
3. Send the price

No buttons.

### 6. Pricing
- Section heading, then one line above the cards: "Every plan works on any phone, in English and Spanish."
- Three cards side by side; the middle one is highlighted (thicker green border, slightly raised) with a "Most popular" badge.

| Card | Price | Features | Button |
| --- | --- | --- | --- |
| Crew | $99/mo | Photo quotes in under a minute, prices from your own production rates, up to 3 crew leads | **Try it** (outlined `.btn--secondary`) → `index.html` |
| Pro (Most popular) | $199/mo | Everything in Crew, plus: up to 10 crew leads, approval queue, owner margin view | **Try it** (filled `.btn`) → `index.html` |
| Fleet | $349/mo | Everything in Pro, plus: unlimited crews, Jobber/LMN export, estimated vs. actual hours | **Try it** (outlined `.btn--secondary`) → `index.html` |

### 7. Closing strip
- Line: "Ready to stop waiting on the owner?"
- Button: **Try it** (filled `.btn`) → `index.html`

### 8. Script
`<script src="data.js"></script>` at the end of `<body>`, unchanged.

## Every button

| # | Where | Label | Style | Goes to |
| --- | --- | --- | --- | --- |
| 1 | Headline | Try it | Filled | `index.html` |
| 2 | Crew card | Try it | Outlined | `index.html` |
| 3 | Pro card | Try it | Filled | `index.html` |
| 4 | Fleet card | Try it | Outlined | `index.html` |
| 5 | Closing strip | Try it | Filled | `index.html` |

Nav links stay as they are (Home, Landing, New quote, Review, Price).

## Build order

1. Replace the placeholder in `<main>`, keeping the head, nav and `data.js` script exactly as they are.
2. Add the `<style>` block with the layout pieces: hero spacing, 3-column grid (1 column on phones), steps strip, featured card, closing strip.
3. Add the page title and Owner line, then build the headline section with its button and the English/Spanish line.
4. Build the three benefit cards.
5. Build the How it works strip.
6. Build the pricing intro line and three pricing cards, with Pro highlighted.
7. Build the closing strip.
8. Check: all 5 "Try it" buttons go to `index.html`, the nav matches `index.html` exactly, there's one `<h1>` (the page title) with the Owner line right under it, and only `landing.html` changed (`git status`).
9. Screenshot at desktop and phone widths in a browser and share them with Trent. Nothing is committed yet.
10. After Trent approves: commit, push `claude/optimistic-ptolemy-hbjg89`, and open a new pull request for `landing.html` (#4 is already merged).
