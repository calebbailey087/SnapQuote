# Ryan's build plan: data.js

Owner: Ryan (Data & QA) · File: `data.js` only · From the Q&A log in `notes/ryan.md`

## What stays the same
- The `window.SnapQuoteData = { rates, quotes }` wrapper, and every field name the pages read: `id`, `status`, `customer`, `address`, `lawnSqFt`, `condition`, `photos[{id,label}]`, `aiSuggested[{taskType, quantity, confidence}]`.
- `rates`: $95 per crew-hour, 35% margin, $1,500 approval limit, and the same 6 task types with the same `minutesPerUnit` and `materialPerUnit`.
- Q-1001 stays first, because review.html and price.html open `quotes[0]` by default.
- Condition values match the radio buttons on new-quote.html: `Maintained`, `Overgrown`, `Heavy`.

## Sections, top to bottom
1. **Header comment**: owner, "only Ryan edits", all data is fake.
2. **`rates`**: unchanged.
3. **`quotes`**: 10 records, as in the table below.
4. **Export**: `window.SnapQuoteData`, unchanged.

## The 10 quotes
Price = (crew-hours × $95 + materials) × 1.35. "Low" = tasks under 0.70 confidence (shown as "check this").

| ID | Status | Sq ft | Condition | Tasks | Price | Low |
|---|---|---|---|---|---|---|
| Q-1001 | draft | 6,400 | Overgrown | mulch, hedge, overgrowth, mowing | ~$533 | 1 |
| Q-1002 | draft | 3,100 | Maintained | mowing, edging, leaves | ~$37 | 1 |
| Q-1003 | needs-approval | 12,500 | Heavy | hedge, mulch (1,150 sq ft), overgrowth, mowing, edging, leaves | ~$1,713 | 2 |
| Q-1004 | draft | 4,800 | Maintained | mowing, edging, mulch, hedge | ~$267 | 1 |
| Q-1005 | draft | 2,500 | Maintained | mowing, edging | ~$23 | 0 |
| Q-1006 | sent | 7,200 | Overgrown | mowing, edging, hedge, overgrowth | ~$153 | 1 |
| Q-1007 | draft | 9,000 | Heavy | mowing, overgrowth, leaves, hedge | ~$286 | 2 |
| Q-1008 | needs-approval | 15,000 | Overgrown | mowing, mulch, hedge, edging, leaves | ~$1,668 | 1 |
| Q-1009 | sent | 5,600 | Maintained | mowing, edging, mulch | ~$343 | 0 |
| Q-1010 | approved | 11,000 | Overgrown | mowing, mulch, hedge, edging, overgrowth | ~$1,653 | 1 |

_Note after building:_ price.html treats margin as a share of the customer price, cost ÷ (1 − 0.35), and rounds to $5, so its prices run higher than this table (Q-1003 shows $1,955, Q-1010 shows $1,885). The same 3 quotes are still over $1,500.

Totals: 5 draft, 2 needs-approval, 2 sent, 1 approved. 3 quotes over $1,500 (Q-1003 and Q-1008 waiting; Q-1010 already approved by the owner). 2 quotes with nothing to check, 2 messy, 6 normal.

Customers are "Sample Customer A" to "J" at made-up Springfield streets. Photos are labels only, 2 to 5 per quote.

## Buttons
None. data.js is a data file. What matters is that every field name stays the same.

## Build order
1. Change Q-1001 overgrowth confidence to 0.66, and enlarge Q-1003 (mulch to 1,150 sq ft, add leaf cleanup).
2. Add Q-1004 to Q-1010.
3. Check: the file loads with no errors, the 3 screens still open, and the prices match the table.
4. Push and open a PR. Push this first so everyone builds on the real data.

## QA after merges
- Check every link and button points to a page that exists. List anything broken; don't fix other people's files.
- Known issue to report: review.html reads `?quote=` and price.html reads `?id=`, so links between them won't open the same quote (Caleb, Tyler).
- price.html doesn't read a quote's `status`, so Q-1010 (already `approved`) still shows "Send for approval" (Tyler).
