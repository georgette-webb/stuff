---
name: pitch-deck
description: Builds a 10-slide investor or stakeholder pitch deck from a 1–2 paragraph idea. Use when the user says "pitch deck", "investor deck", "fundraising deck", "demo day deck", "sales deck", or wants the structure for a deck. Outputs slide-by-slide content with the right framework (Sequoia/Pitchbook/Y Combinator), not generic templates.
when_to_use: user says "pitch deck", "investor deck", "fundraising", "Y Combinator deck", "demo day", "10-slide deck", "stakeholder deck", "sales deck"
argument-hint: <product or company>
---

# pitch-deck

A pitch deck is a story told in slides. The story has a familiar shape; the slides are just *how you pace it*.

## The 10 slides (Sequoia/YC consensus shape)

| # | Slide | Job |
|---|---|---|
| 1 | **Title** | What's the company name + one-line tagline |
| 2 | **Problem** | Whose life is bad, and how |
| 3 | **Solution** | What you do — concrete, demoable |
| 4 | **Why now** | Why this is possible / urgent in 2026 |
| 5 | **Market** | Size and shape of the opportunity |
| 6 | **Product** | Show the thing — screenshots, video, live |
| 7 | **Traction** | Proof anyone wants this |
| 8 | **Business model** | How money flows |
| 9 | **Team** | Who you are; why you specifically |
| 10 | **Ask** | What you want — money, advisors, intros |

That's the bones. Order can flex, but the *job of each slide* doesn't change.

## Per-slide rules

### 1. Title
- Company name, logo, one-line tagline (8–12 words)
- Your name + role + email
- Date if it'll get forwarded

**Tagline test:** if you remove your company name, can someone still know what you do? "Stripe — payments infrastructure for the internet" passes. "Acme — building the future of work" fails.

### 2. Problem
One sentence stating the pain. One sentence saying who has it. One showing the cost (time, money, frustration). **Don't statistic-dump** — one number, one human anecdote.

❌ "Email is broken." (Vague.)
✅ "Customer support teams spend 4 hours a day searching for the same five answers across Slack, Notion, and Zendesk."

### 3. Solution
*Show, don't tell.* If possible, the slide is a screenshot or 5-second clip of the product doing the thing. If not yet possible, a clear before/after.

The headline is one sentence. It's not "Our AI-powered platform leverages..." — it's "We index your team's knowledge so the answer is one click."

### 4. Why now
The slide most decks skip. The investor's quiet question: *why didn't this exist 5 years ago, and why will it be too late in 5 years?*

Strong "why nows":
- A platform shift (LLMs reaching capability X this year)
- A regulatory change (X became legal / required)
- A demographic shift
- A pricing collapse (something that cost $1000 now costs $1)

Without a strong why-now, the deck reads like a feature, not a company.

### 5. Market
Three numbers max:
- **TAM** (total addressable market) — must be at least $1B for venture
- **SAM** (serviceable addressable) — what you can realistically reach
- **Beachhead** — the specific wedge you're going for first

Bottom-up math beats top-down. ("X potential customers × $Y revenue each = $Z" beats "the global market for nonsense is $400B per Gartner.")

### 6. Product
A real screenshot or live demo URL. Two or three callouts on the screenshot pointing at the *non-obvious value*. The investor isn't a designer; they need pointers.

If pre-product: a Figma mockup is fine, but label it as such. Don't fake screenshots.

### 7. Traction
Whatever the strongest metric is, lead with it.

In rough order of strength:
1. **Revenue with growth rate** — "$80k MRR, 22% MoM"
2. **User growth with retention** — "12k WAU, 65% W4 retention"
3. **Pilot/LOI** — "3 paid pilots with named logos"
4. **Waitlist + signal** — "8k waitlist, 30% from inbound"
5. **Pre-traction signal** — interviews, NPS, churn data from a related job

Be honest. A small, real number beats a big made-up one. VCs detect inflation.

### 8. Business model
One slide. How you make money, what the unit economics look like.

For SaaS: pricing tiers, ACV, target gross margin.
For marketplaces: take rate, GMV.
For consumer: monetization plan + comps.

If you don't know yet, say so — and show what comparable companies do.

### 9. Team
Why you, specifically, are the right people. Highlight:
- Domain expertise (worked in the problem)
- Technical capability (shipped hard things)
- Founding chemistry (worked together / known each other long)

Skip the laundry list of degrees. Pick the 2 facts about each founder that matter.

### 10. Ask
Be specific. "Raising $2M to reach $1M ARR by Q4 2026; primarily for 3 engineers + 1 GTM hire."

Add: how to contact, decision timeline, lead status if applicable.

## Optional / context-dependent slides

Add only if needed:
- **Competition** — only if the field is crowded; a 2x2 with two real axes (not "easy/powerful")
- **Moat / Defensibility** — for technical investors who'll ask
- **Roadmap** — only if pre-revenue, to show the path
- **Use of funds** — for a specific raise, breakdown of how the money becomes results
- **Unit economics** — for marketplaces, fintech, hardware
- **Risks** — bold move; build credibility by naming them

Skip these unless asked or the gap is obvious.

## Deck design rules

- **One idea per slide.** If the slide has two ideas, split it.
- **Headline does the work.** Your slide should be readable from headline + image alone.
- **No bullet salad.** Three short bullets max. Or zero.
- **No generic stock photos.** Either real screenshots or no images.
- **Brand the deck.** Custom typography and colors, not Keynote defaults.
- **Read the deck aloud, no narration.** If it doesn't make sense without you talking, fix the slides.
- **PDF + Google Slides + a public link.** Send all three.

## Frameworks for specific contexts

### Y Combinator demo day (3-min pitch)
Strip to: Problem (15s) → Solution (30s) → Demo (60s) → Traction (45s) → Ask (30s). The deck is the prompt; you talk most of it.

### Series A / B
More on team and product depth; less on "why now" (you're past that). Add unit economics, retention cohorts, pipeline.

### Acquihire / acquisition pitch
Reframe: you're selling the team and tech, not the future of the company. Different deck.

### Internal stakeholder deck
Replace "Ask" with "Decision needed." Replace "Market" with "Why this team should do it now." Otherwise same shape.

### Sales deck
Different beast — not this skill. (Could spawn a sister skill.)

## What not to do

- ❌ Don't open with "Our mission is to..." — investors zone out.
- ❌ Don't use the words "revolutionary", "disruptive", "next-gen", "AI-powered" without saying what specifically.
- ❌ Don't put 12 logos in a competitive landscape slide. 4 is plenty.
- ❌ Don't include screenshot mockups of features that don't exist without labeling them as concepts.
- ❌ Don't put your address, phone, fax, all social media on the title slide.
- ❌ Don't use generic stock photography of diverse-team-pointing-at-laptop. Use real screenshots or no images.
- ❌ Don't include the founders' photos on the team slide unless the photos are good. Bad headshots hurt.
- ❌ Don't quote yourself.
- ❌ Don't pad to 30 slides. The 10-slide rule is a feature.
