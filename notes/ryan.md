Ryan · Data & shared styles owner · I own styles.css and data.js.

## Step 3 · Planning Q&A log (data.js)

**Q1. What statuses should the sample quotes have, and how many of each?**
A: 10 quotes: 5 `draft`, 2 `needs-approval` (both over $1,500), 2 `sent`, 1 `approved`.

**Q2. Keep the 3 existing quotes (Q-1001 to Q-1003) and add 7 new ones (Q-1004 to Q-1010)?**
A: Yes. Keep Q-1001 to Q-1003 (Q-1001 stays first, since review.html and price.html open the first quote by default), make Q-1003's job bigger so it really is over $1,500, and add Q-1004 to Q-1010.

_QA note:_ review.html reads `?quote=` but price.html reads `?id=`, so a link from one won't open the same quote on the other. Report to Caleb and Tyler.

**Q3. Keep the company rates as they are ($95 per crew-hour, 35% margin, $1,500 approval limit, the same 6 task types)?**
A: Yes, no changes: $95 per crew-hour, 35% margin, $1,500 limit, same 6 task types. review.html and price.html are already built on these numbers.

**Q4. How should AI confidence be mixed? (Both pages flag anything under 0.70 as "check this".)**
A: Yes. About 6 quotes mostly high (0.80 to 0.97) with one task at 0.55 to 0.69; about 2 all high; about 2 with two or more tasks under 0.70. Low scores go on hard-to-see tasks (overgrowth clearing, leaf cleanup); mowing stays high.

**Q5. How should customer names, addresses and photo labels look?**
A: Yes. Customers stay "Sample Customer D, E…"; made-up streets in Springfield; photos are labels only (no image files); lawn sizes from 2,500 to 15,000 sq ft.

**Q6. Add any new fields to each quote (for example a date or crew lead name), or keep exactly the fields that exist today?**
A: Keep exactly today's fields. New fields wouldn't show anywhere without the page owners changing their code.

Build plan: see `notes/ryan-plan.md`.

## Step 4 · What I built (data.js)
- 10 sample quotes (Q-1001 to Q-1010): 5 draft, 2 needs-approval, 2 sent, 1 approved. Rates and field names unchanged.
- Q-1003, Q-1008 and Q-1010 are over the $1,500 limit, so "Send for approval" now shows on price.html.
- Tested: every page loads with no JavaScript errors; the quote menus on review.html and price.html list all 10; Q-1003 shows $1,955 with "Over $1,500 limit" and the "check this" badges on 2 tasks.
- QA list for teammates is in notes/ryan-plan.md.
