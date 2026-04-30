---
name: micro-copy
description: Writes UI microcopy — button labels, error messages, empty states, tooltips, onboarding copy, confirmation dialogs. Use when the user says "button label", "error message for", "empty state", "tooltip", "onboarding copy", "confirmation message", "form labels", or wants the small words in a UI rewritten. Produces voice-consistent, action-oriented, human-feeling copy.
when_to_use: user says "button text", "button label", "error message", "empty state", "tooltip", "onboarding copy", "confirmation dialog", "form labels", "microcopy", "UX copy"
argument-hint: <UI element or screen>
---

# micro-copy

Microcopy is where most apps quietly betray themselves. A button labeled "Submit" tells the user the developer ran out of time. A button labeled "Send invite" tells them what's about to happen.

## The five microcopy moments

Each has a different rule.

### 1. Buttons (CTAs)

**Rule:** The button label = the verb the user is committing to.

✅ Good
- `Send invite`
- `Save changes`
- `Delete account`
- `Sign in with Google`
- `Cancel reservation`

❌ Bad
- `Submit` (submit what?)
- `OK` (OK to what?)
- `Continue` (only OK if context is unmistakable)
- `Click here` (never)
- `Get started` (vague unless paired with onboarding)

For destructive actions, name the destruction: `Delete 3 messages`, not `Confirm`.

For value-creating actions, name the outcome: `Create project`, not `Add`.

### 2. Error messages

**Rule:** What happened, why, what to do.

Three sentences, max. In that order.

✅ Good
- "Couldn't connect to the server. Check your internet and try again."
- "Email already in use. Try signing in instead."
- "Card declined. Your bank may have flagged it — try another card or call them."

❌ Bad
- "Error 500" (jargon, no help)
- "Something went wrong" (the lazy default)
- "Invalid input" (which input? why invalid?)
- "An error occurred while processing your request. Please try again later." (generic, padded)

For technical errors that the user can't fix: be honest. "We're having trouble — our team is looking into it. Try again in a minute, or contact support@."

For validation errors: appear inline, next to the field. Plain language. "Password needs 8+ characters." Not "Password does not meet complexity requirements."

### 3. Empty states

**Rule:** Tell them what goes here, why it's empty, and what to do — with personality.

The empty state is the most-skipped UX surface and the highest-leverage. A great empty state turns "this app is broken" into "I get it, let me try."

Pattern:
1. **One-line explanation** — what would normally be here
2. **Clear next action** — a button or a hint
3. **Optional flavor** — a single line of personality, not a paragraph

✅ Good
> "**No invoices yet.**
> When you bill someone, it'll show up here.
> [ Create invoice ]"

> "**Your inbox is clean.** Enjoy it.  
> [ Compose ]"

❌ Bad
> "No data found." (Defeated.)
> "There are currently no items to display." (Robotic.)

### 4. Tooltips & helper text

**Rule:** Add information that isn't already obvious from the label.

If a tooltip just repeats the label, kill it. If it adds *what happens when I do this* or *what this affects*, keep it.

✅ Good
- Field: `2FA recovery codes` → Tooltip: "One-time codes you can use if you lose your phone. Save them somewhere safe."
- Toggle: `Reduced motion` → Tooltip: "Simpler animations across the app. Helps with motion sickness."

❌ Bad
- Field: `Email` → Tooltip: "Enter your email." (Useless.)

### 5. Confirmation dialogs (destructive actions)

**Rule:** Name the consequence specifically. Make the destructive button distinct.

✅ Good
> Delete this project?
> The 47 issues, 12 PRs, and webhooks will be permanently removed. This can't be undone.
> [ Cancel ] [ Delete project ]

❌ Bad
> Are you sure?
> [ Cancel ] [ OK ]

For especially destructive actions, require the user to type the resource name (GitHub does this for repo deletion). Annoying friction is the point.

## Voice rules across all microcopy

### Be the user's friend, not their secretary
- Use "you" / "your" — second person.
- Use first person *for the user's voice in their own actions*: "Save my changes", not "Save your changes" — only if the brand has decided on "I" framing.

### Active voice, present tense
- ✅ "Stripe charges your card."
- ❌ "Your card will be charged by Stripe."

### Cut formality unless the brand demands it
- ✅ "Couldn't sign in"
- ❌ "Sign-in failed. Please try again."

### Use sentence case, not Title Case
- ✅ "Save changes"
- ❌ "Save Changes"
(Exception: branded labels for product names.)

### Avoid filler
Cut: "please", "kindly", "we apologize for the inconvenience", "as you may know", "just".

### Number formatting
- "3 messages" not "3 message(s)"
- "1 minute" not "1 minutes"
- Pluralize correctly. The cost is one ICU expression or a `messages.length === 1 ? 'message' : 'messages'`.

### Internationalization
If the product will be localized, write copy that survives translation:
- Avoid puns and idioms
- Avoid ambiguous pronoun references
- Use full sentences, not interpolated fragments
- Provide context to translators (especially for "Save", which has many translations)

## Templates per scenario

### Loading state
- "Saving…" / "Loading invoices…" — present continuous tells the user what's in flight.
- Optional: "This usually takes a few seconds." for actions over 2s.
- Don't say "Please wait." (Of course they're waiting.)

### Onboarding
- Address one job per step.
- The first action should be small. The reader earns confidence.
- Skip "Welcome to <product>!" — show, don't greet.

### Form validation
- Inline, beneath the field.
- Specific. "Phone number needs a country code, e.g. +1." Not "Invalid format."
- Positive when possible: "Looks good" beats nothing.

### Success / toast
- Short. State what happened.
- "Invoice sent." — Not "Your invoice has been successfully sent to the recipient."
- Optional: undo button. ("Invoice sent. [ Undo ]")
- Auto-dismiss in 4–5s. Errors stick until acknowledged.

### Confirm-destructive
See section 5 above.

## What not to do

- ❌ Don't use "Oops!" Anywhere. Ever.
- ❌ Don't write friendly-cute copy that masks a real problem ("Whoops! Looks like our hamsters are tired.")
- ❌ Don't apologize unless you're at fault. ("We're sorry for the inconvenience" is fine for outages, performative for "your password is wrong".)
- ❌ Don't use icons without text. Icons are decoration; text is the contract.
- ❌ Don't make the user re-enter information you have.
- ❌ Don't title-case button labels.
- ❌ Don't use "click here". Make the verb part of the link.
- ❌ Don't write copy that assumes the user read your previous screen. They didn't.
- ❌ Don't write empty states for designers' demos that make sense only in the demo.
