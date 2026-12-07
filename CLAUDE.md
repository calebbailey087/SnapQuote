# Snap & Quote - project notes for Claude

## Product summary

Snap & Quote helps residential lawn and landscape maintenance companies give customers an accurate, profitable price on the spot, without waiting for the owner. Crew leads snap job photos, and the AI turns them into suggested tasks and quantities priced from the company's own production rates.

## Screens

1. **new-quote.html** (Start): enter the address, lawn size and condition, and snap photos.
2. **review.html** (Core job): check the AI-suggested tasks and quantities, and edit any that are off.
3. **price.html** (Result): see the price, then share it with the customer or send it for approval if it's over the limit.

## Files and owners

| File | Owner | Notes |
| --- | --- | --- |
| index.html | Benjamin | Home page |
| landing.html | Trent | Landing page |
| new-quote.html | Steven | Screen 1 (Start) |
| review.html | Caleb | Screen 2 (Core job) |
| price.html | Tyler | Screen 3 (Result) |
| blog.html | Ryan | Marketing blog post |
| styles.css | Ryan | Shared styles, used by every page |
| data.js | Ryan | Sample records and production rates, used by every page |
| CLAUDE.md | Shared | Project notes; change through a pull request |
| notes/ | Everyone | Anyone may add their own files here |

## Rules

- Plain HTML, CSS and JavaScript only. No frameworks, no build step, no package managers.
- Every page uses `styles.css`, `data.js` and the same nav bar. Each page includes:
  - `<link rel="stylesheet" href="styles.css">` in `<head>`
  - `<script src="data.js"></script>` at the end of `<body>`
  - The nav bar markup from `index.html`, unchanged
- Only edit your own file. If you need a change in `styles.css` or `data.js`, ask Ryan.
- Everyone may add their own files in `notes/`.
- Every page has a heading and an `Owner: [name]` line.
- Sample data is fake. Never put real customer names, addresses or photos in the repo.

## Data shape (data.js)

- `SnapQuoteData.rates`: crew hourly rate, margin, approval limit, and per-task production rates (`minutesPerUnit`, `materialPerUnit`).
- `SnapQuoteData.quotes`: sample quotes with `id`, `status`, `customer`, `address`, `lawnSqFt`, `condition`, `photos` and `aiSuggested` tasks (`taskType`, `quantity`, `confidence`).
