Trent - Landing page owner - landing.html

## Landing page: clarifying questions log

Questions Claude asked before building `landing.html`, and Trent's answers.

### Q1. Where should the design and layout come from?
CLAUDE.md has no design references and no wireframe was attached. Options: (a) attach the wireframe and references, (b) match the existing `styles.css` look and the other pages, (c) something else.

**Answer:** (b). Match the existing look in `styles.css` and the other pages so the app looks like one site. Use getjobber.com/industries/landscaping as the feel: clean and simple, a bold headline at the top, benefit cards, then pricing cards side by side with the middle plan highlighted. Section order: headline with "Try it" button, 3 benefits, How it works, pricing, then a final "Try it" button. (No wireframe was attached.)

### Q2. How do we handle styles that `styles.css` doesn't have (3-column grid, featured card, hero)?
Options: (a) a small `<style>` block in `landing.html` using only `styles.css` variables, (b) request shared classes in `styles.css`, (c) existing classes only, plainer look.

**Answer:** (a). Use a small `<style>` block in `landing.html` that only uses the variables from `styles.css`. Also: the integrator is Caleb, not Ryan. CLAUDE.md is out of date on that, so don't send anything to Ryan.

### Q3. How should the pricing "Try it" buttons work?
Options: (a) a "Try it" in each card (Pro filled, others outlined), then a closing strip with one final "Try it", (b) one centred button under the cards, (c) one per card and no closing section.

**Answer:** (a). Closing line: "Ready to stop waiting on the owner?" No PR needed for CLAUDE.md; Trent will tell Caleb to fix it.

### Q4. How much of the wording should Claude write?
Options: (a) Claude writes it from the brief, short and plain, no invented features, prices, testimonials or names, (b) Trent gives headline and subheadline, (c) Trent gives everything.

**Answer:** (a), with these guidelines:
- Lead with saving time and labor.
- Headline: "Quote on the spot. No waiting on the owner."
- Subheadline: "Crew leads snap a few photos, and Snap & Quote turns them into a priced time estimate in under a minute, using your own production rates."
- Benefits: (1) no more site visits or night-time quoting for the owner, (2) no more underbid jobs that run over hours, (3) the owner stays in control with approval limits and margins crews can't see.
- Mention that it works in English and Spanish.
- Keep everything short.

### Q5. Is English and Spanish on every plan, and where should it go?
Options: (a) all plans, under the headline button and on each card, (b) all plans, mentioned once in the headline section, (c) only some plans.

**Answer:** (b), all plans. Put "Works in English and Spanish" under the headline's "Try it" button. Add one line above the pricing cards: "Every plan works on any phone, in English and Spanish." Don't repeat it on each card.

### Q6. What happens after the build?
Options: (a) build and show screenshots, no commit, (b) same, then after approval commit, push and open a new PR, (c) build, commit and push right away.

**Answer:** (b). But don't build yet: first log these questions here and write a build plan in `notes/trent-plan.md`.

## Landing page: build log

### What I built
`landing.html`, the landing page for owners of 10–40 person lawn companies deciding whether to try Snap & Quote ([PR #7](https://github.com/calebbailey087/SnapQuote/pull/7)). Top to bottom:
- **Page title and Owner line:** "Why Snap & Quote" as the page's only `<h1>`, with "Owner: Trent" right under it, in the same spot and style as `index.html`.
- **Headline card:** "Quote on the spot. No waiting on the owner." (an `<h2>`, styled large), the subheadline, a **Try it** button and "Works in English and Spanish".
- **Three benefits:** no more site visits, no more underbids, you stay in control.
- **How it works:** Snap photos → Review tasks → Send the price.
- **Pricing:** "Every plan works on any phone, in English and Spanish.", then Crew $99/mo, Pro $199/mo (highlighted, "Most popular") and Fleet $349/mo, each with a **Try it** button.
- **Closing strip:** "Ready to stop waiting on the owner?" with a final **Try it**.

It uses the shared nav, `styles.css` and `data.js`, with a small `<style>` block in `landing.html` that only uses `styles.css` variables. After the first review I moved the Owner line to a footer and added two lines to the Crew card. In a follow-up I moved the Owner line back to the top and removed the now-empty footer, then placed it just above the headline card so it's left-aligned in the same `.page__owner` markup and style as `index.html` and `new-quote.html`. Finally I added a "Why Snap & Quote" `<h1>` page title above it to match the top of `index.html`, and made the card's headline an `<h2>` so the page has only one `<h1>`.

### How I tested it
- Opened the page in Chromium (Playwright) and took full-page screenshots at desktop (1280px) and phone (iPhone 13) widths, then reviewed them.
- Checked that all five **Try it** buttons link to `index.html`.
- Checked that the page has no horizontal scroll at phone width and that cards and steps stack into one column.
- Compared the nav markup with `index.html`: identical.
- Checked there is one `<h1>`, and that the page title and "Owner: Trent" line have the same position, size, weight, font, colour and alignment as on `index.html`, with a side-by-side screenshot.
- Checked with `git status` that only `landing.html` and my notes files changed.

### Unfinished
- **"Try it" goes to the home page.** All buttons link to `index.html`; there's no sign-up or trial flow yet.
- **Pricing is in the page, not `data.js`.** Plans and prices are written into `landing.html` because `data.js` has no plan data. If prices change they must be edited there, or moved into `data.js` by Caleb.
- **No real screenshots or photos** of the app on the page yet.
- **Not tested on real phones,** only in a desktop browser emulating one, and not checked with a screen reader.
- **Colours and fonts are still a first pass:** `styles.css` says they need confirming before launch.
- **CLAUDE.md still names Ryan as the integrator** instead of Caleb; Caleb is fixing it.
- **The English/Spanish claim is copy only.** The page itself is English only.
- **The page title change is waiting for review.** [PR #7](https://github.com/calebbailey087/SnapQuote/pull/7) (the page), [PR #9](https://github.com/calebbailey087/SnapQuote/pull/9) (Owner line moved to the top) and [PR #11](https://github.com/calebbailey087/SnapQuote/pull/11) (Owner line left-aligned above the card) are merged. The "Why Snap & Quote" title is pushed to my branch but not yet in a pull request.
