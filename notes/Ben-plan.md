# New quote: build plan

Owner: Benjamin

This is a plan only; no code is written yet. It follows Ben's brief: one page, `new-quote.html`, with three steps. Where the brief and the repo disagree, the plan follows `data.js` and CLAUDE.md and lists the conflict under "Open questions" at the end. Those questions are logged in `notes/Ben.md` as they get asked.

**Depends on Q1 (still open).** CLAUDE.md gives `new-quote.html` to Steven and splits the flow across three files. If the answer is "step 1 only", sections 4–5 below move to `review.html` (Caleb) and `price.html` (Tyler), and the plan for them becomes a handoff (see "If Q1 = A").

## Page skeleton (kept as CLAUDE.md requires)

- `<link rel="stylesheet" href="styles.css">` in `<head>`.
- The nav bar markup from `index.html`, unchanged.
- `<h1>` heading and an `Owner:` line. The name on it depends on Q1.
- `<script src="data.js"></script>` at the end of `<body>`, followed by this page's own inline `<script>`.
- Page-only styles (carousel, switches, steppers, large price) go in a `<style>` block in this file, because `styles.css` is Ryan's. Any style worth sharing becomes a request to Ryan.
- Existing classes to reuse: `.page`, `.page__owner`, `.card`, `.stack`, `.grid`, `.muted`, `.btn`, `.btn--secondary`, `.badge--ai`, `.badge--over`.
- Phone first: one column, 16px gutters, large tap targets, with the main button at the bottom of each step.

## Sections, top to bottom

### 1. Nav bar
- Data: none.
- Links: unchanged from `index.html` (Home, Landing, New quote, Review, Price).

### 2. Heading, owner line and step indicator
- Heading "New quote", the `Owner:` line, and "Step 1 of 3 · New quote / Review the work / Price".
- Data: none.
- The indicator is display only, not buttons. Moving between steps uses the step buttons below.

### 3. Step 1: New quote (form)
| Field | Input | data.js field it fills |
| --- | --- | --- |
| Customer | text | `quotes[].customer` |
| Address | text | `quotes[].address` |
| Lawn size (sq ft) | number, required, > 0 | `quotes[].lawnSqFt` |
| Lawn condition | 3 radio buttons | `quotes[].condition` (labels need Q: see open questions) |
| Photos | file input, camera allowed, max 6, thumbnails with remove buttons | `quotes[].photos` (`{ id, label }`) |

- Photos stay in the browser only (object URLs). Nothing is uploaded or saved, so no real photos reach the repo.
- Proposed (needs a yes): a "Start from sample" picker that fills the form from `SnapQuoteData.quotes` (Q-1001, Q-1002, Q-1003), for demos.
- **Button: "Analyze photos"** (primary). It checks the required fields, then goes to Step 2. There's no real AI: the suggested tasks come from the matching sample quote's `aiSuggested`. Which sample to use is an open question.

### 4. Step 2: Review the work
- **Photo carousel:** one photo at a time, with Prev/Next buttons and swipe, and a "2 of 4" counter. It shows the photos Luis took. When a sample quote is loaded, it shows labelled placeholders from `photos[].label`.
- **Task list:** one row per task:
  - On/off switch.
  - Task name from `rates.tasks[taskType].label`, with the unit from `.unit`.
  - Quantity with − and + buttons, starting from `aiSuggested[].quantity`. The step size is an open question.
  - An AI confidence badge (`.badge--ai`) from `aiSuggested[].confidence`, for example "AI 84%".
  - Uses: `rates.tasks`, `quotes[].aiSuggested`.
- **Button: "Back"** (secondary). Returns to Step 1 with the form values kept.
- **Button: "Calculate price"** (primary). Goes to Step 3. It's disabled when no task is switched on.

### 5. Step 3: Price
- **Price** in large type.
- **Crew time:** total minutes from `minutesPerUnit × quantity`, shown as hours and minutes. The `data.js` comment says minutes are for a 2-person crew.
- **"Owner view" switch** (off by default). It shows labor cost, materials cost, total cost, profit in dollars, and margin %.
- **Notes for the office:** an empty textarea, shown only when price > `rates.approvalLimit` (1500). An "Over limit" badge (`.badge--over`) appears with it.
- Uses: `rates.crewHourlyRate`, `rates.marginPercent`, `rates.approvalLimit`, `rates.tasks[].minutesPerUnit` / `.materialPerUnit`, plus the condition multiplier.
- **Button: "Back"** (secondary). Returns to Step 2 with the task edits kept.
- **Button: "Text the customer"**, shown when price ≤ 1500. The plan is an `sms:` link with a short prefilled message. That needs confirming.
- **Button: "Send to office"**, shown when price > 1500. It goes to `approvals.html`, which doesn't exist yet (see open questions).
- The brief says "under $1,500" and "over $1,500". The plan treats exactly $1,500 as under, which matches the `data.js` comment ("quotes above this").

## Pricing (planned)

Every number is read from `SnapQuoteData.rates` and nothing is hard-coded. If the rates change, that's a change Ryan makes to `data.js`, not to this page.

1. For each switched-on task: minutes = quantity × `minutesPerUnit`.
2. Labor $ = minutes ÷ 60 × `crewHourlyRate` × condition multiplier (mowing, hedge trimming and weeding only).
3. Materials $ = quantity × `materialPerUnit`.
4. Total cost = labor + materials.
5. Price = total cost ÷ (1 − margin), rounded to the nearest $5. Profit = price − total cost.

The rates in the brief ($28 + $15/hr, a 30% margin on price) don't match `data.js` ($95 per crew-hour, a "35% margin on cost"). The open questions cover this.

## Moving between steps

- All three steps are in the page at once. Only the current step is visible, and the others are hidden.
- State is one JavaScript object: form values, photos, and tasks with on/off and quantity. Back and forward keep it.
- On each step change, the page scrolls to the top and focus moves to the step heading.

## Build order

1. Skeleton: nav, heading, owner line, step indicator, the empty step containers, and scripts. Check that it matches the other pages.
2. Step 1 form with validation and photo thumbnails, including the max of 6 and remove.
3. Step switching: "Analyze photos", "Back" and "Calculate price" with the state kept.
4. Step 2 task list from `aiSuggested`: switches, − and +, confidence badges.
5. Step 2 photo carousel.
6. Pricing function, checked by hand against one sample quote before any of it is wired into the UI.
7. Step 3: price, crew time, Owner view.
8. Over-limit branch: badge, notes box, and the "Send to office" / "Text the customer" swap.
9. Phone check at 375px width, keyboard and screen-reader labels, and a full click-through of every button.

## If Q1 = A (step 1 only)

- `new-quote.html` gets sections 1–3 only. "Analyze photos" links to `review.html`.
- Sections 4–5 are handed to Caleb and Tyler as notes.
- The three pages need a shared way to pass the quote between them, such as `localStorage` or `?quote=Q-1001`. All three owners would have to agree on it.

## Open questions (asked one at a time, logged in notes/Ben.md)

1. Ownership and whether one file holds all three steps (asked; waiting for an answer).
2. Data file: the brief says `quotes.js`. The repo has `data.js`. Is it `data.js`?
3. Rates: should the brief's numbers ($28 + $15/hr, a 30% margin on price) replace `data.js`'s ($95 per crew-hour, 35% on cost)? If yes, that's a request to Ryan.
4. Tasks: the brief lists mow, mulch, hedges, weeding and haul-off. `data.js` has mowing, edging, mulch beds, hedge trimming, overgrowth clearing and leaf cleanup. There are no weeding or haul-off rates in `data.js`.
5. Conditions: the brief says well kept / needs work / overgrown. `data.js` uses Maintained / Overgrown / Heavy. How do they map, and should the 1.0 / 1.15 / 1.3 multipliers go into `data.js`?
6. Steps for − and +: how much should each tap change, per unit?
7. Which sample quote should "Analyze photos" use? Should there be a "Start from sample" picker?
8. "Text the customer": an `sms:` link, or only a confirmation message for now?
9. `approvals.html`: who owns it? It isn't in CLAUDE.md's file table.
10. Design: CLAUDE.md has no design references. `mockup.html` and the wireframe weren't attached. Can you add them, for example to `notes/`?
