StoryCV helps mid-career professionals talk through their work and walk away with resume bullets that finally sound like them. The brand is white and warm cream, espresso ink, a coral that means action and a sunflower that means attention, with plain words. Everything should feel like a good conversation, not a form.

## Content fundamentals

- **Say it like a person.** Short sentences. Fragments are fine. Periods do the work: "Copy. Paste. Keep forever."
- **Talk to "you".** The reader did the work; StoryCV helps them find the words. Never "users" or "candidates" in customer-facing copy.
- **Sentence case** for headlines and buttons. Uppercase only in the `eyebrow` and `tagline-caps` styles.
- **Two-beat headlines (marketing).** Set the setup in `ink`, the payoff in `coral`:
  - "Just talk about your **work.**"
  - "It digs for the story you **skipped.**"
  - "Your work deserves **better words.**"
  - "You did the work. **Now let's find the words.**"
- **Be specific.** Real numbers and real details beat adjectives ("shipped it in 6 weeks, and cut cart abandonment by 18%").
- No emoji. No em dashes. No buzzwords ("leverage", "unlock", "game-changer").
- Brand name: **StoryCV** in prose and in the wordmark; **story.cv** only as the URL.
- Tagline: "For every chapter of your career". Promise line: "Build your career story."

## Colour

Five colours, each with one job. Coral is **action**, sunflower is **attention**, sage is **success**, and espresso (`ink`), cream, sand and white carry everything else. Espresso and cream are what keep coral and yellow from looking like a fast-food brand.

Every pairing is checked in the **Accessibility** section, which has the full contrast matrix. In short: small coral text uses `coral-deep`, yellow is never text or a line, control borders use `line`, and colour never carries meaning alone.

**Where each background goes**

- **App:** the work area and all non-sidebar surfaces are plain `surface` (white). The sidebar alone is `cream`. A full cream screen feels heavy, so never use cream as the main app canvas.
- **Marketing website:** `surface` (white) is the page, hero, and section background. The header is white at 96% opacity with a `sand` bottom border. Cards are white with a 1px `sand` border; never fill cards with cream or sand.
- Use `cream` (`#FFF8EA`) for at most one highlight section per page, such as a testimonial or pricing section. Keep white space between cream areas; do not let cream sections touch.
- Keep dark `ink` (`#382D25`) sections for the footer. Other marketing materials may use the broader palette in their own layouts.

**Proportions**

- **App:** white, cream and sand about 80%, `ink` about 15% (mostly text), `coral` 3% or less (the one button), `sunflower-tint` 2% or less (highlights), `sage` only when something succeeds.
- **Marketing website:** white about 80%, cream up to 5%, espresso about 10% (text and footer), coral about 3%, and sand plus sunflower about 2% combined. Sage is for success states, not page backgrounds.

**Coral: action**

- `coral` goes on the logo, the **one** primary action per app screen (the primary `Button` or the `MicButton`, never both), and the payoff word in marketing headlines.
- Never for gaps, highlights, success, errors, links or decoration in the app.
- Coral is 3.64:1 on white and 3.44:1 on cream, so coral text must be 24px+ or bold 19px+; smaller coral text uses `coral-deep`. Labels on coral use `on-coral` at the `button` style; compact buttons are filled with `coral-deep`. Buttons hover and press to `coral-deep`.

**Sunflower: attention**

- `sunflower` is a **fill only**: marketing blocks, stickers, a "Best results" pill. Text on it is always `ink`. Never yellow text, lines or icons (1.5:1 on cream), never white on yellow, never a yellow button.
- `sunflower-tint` is the in-app highlighter: behind a phrase or bullet that needs more detail (always with the `sunflower-ink` underline: use `.scv-gap`), selected chips and the "Your bullet so far" panel.
- `sunflower-ink` draws progress bars, question counters ("2 of 5 answered"), question dots on a resume and selected outlines.

**Sage: success**

- `sage` for check marks and large success fills; `sage-ink` for success text and small icons ("Saved", "Ready to copy", "Updated"); `sage-tint` for success backgrounds like toasts.
- Sage is never a button colour.

**Text and states**

- Text is `ink` (espresso). `ink-muted` is for captions and footnotes and passes AA at any size.
- Control borders (inputs, checkboxes, unselected chips) use `line`; `sand` is for decorative borders only.
- Errors use `ink` text with an alert icon. Never coral, so a failure never looks like a brand moment.
- `dot-grid` is for marketing dot blocks only. `illus-*` colours belong to the animated illustrations only.

## Type

- One family: **Onest** (Google Fonts) at every level. Load it with `https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700;800&display=swap`.
- Headlines (`display`, `h1`, `h2`) are 700 with slight negative tracking. `h3` is 600.
- Body is `body` (16px). Lead paragraphs use `body-lg`.
- `eyebrow` is 11px, 600, uppercase, tracked 0.08em, `ink` text inside a white pill with a numbered coral dot ("01 GUIDED CONVERSATION").
- `tagline-caps` is the wide-tracked uppercase line under the name on the banner.

## Shape, space and depth

- Corners are soft. `radius-md` for buttons and bubbles, `radius-lg` for cards and windows, `radius-pill` for eyebrow pills and the mic.
- Spacing runs on `space-*`. Give headlines room: `space-6` from headline to body, `space-12` between sections.
- Depth is gentle: `shadow-card` under cards, `shadow-coral` under the primary button or the mic. No hard borders around cards.
- Focus ring: a solid 2px `ink` outline, 2px offset.

## Backgrounds and motifs

- **Product screens:** plain `surface` (white) work area, with a `cream` sidebar only. No pattern, no motif, nothing behind the content. The one coral action carries the page.
- **Marketing website:** white page, hero, and section backgrounds, with at most one cream highlight section per page. Keep the espresso footer. Use the dot grid only as small 5×4 blocks in `dot-grid` at `dot-pitch`.
- **Other marketing materials:** `cream` may be the main ground, with `sunflower` blocks and `ink` sections for contrast.
- No background circles or blobs. No gradient washes, no photos of people, no stock imagery.

## Logo

The mark is called **the turn**: two opposite quarters of one circle (top left and bottom right) and a dot. The quarters are the same story seen from either side of a change; the dot is the moment that explains the change. It is built on an 8 by 8 grid from a radius-4 circle, split by a 0.3 gap, with a radius-1.4 dot in the open corner. Use the SVGs in **Logos**; never redraw, recolour or stretch them.

- **One colour, always.** The quarters and the dot are the same colour. What changes is the ground. Six colourways: coral on cream (primary), espresso on cream (documents, invoices, email footers), cream on coral (app icon, favicon, avatars, ads, merch), cream on espresso (video intros, dark sections, slides), coral on espresso (end cards, launch moments), and espresso on `sunflower` (stickers and seasonal posts only, never the default).
- **The wordmark** is StoryCV in Onest ExtraBold (800), tracking -0.02em. Use the `Logo` component or the lockup SVGs.
- **Lockup.** Mark on the left (above it in square spaces). Mark height is 0.86 of the type size; the gap is one dot diameter (0.35 of the mark). Primary lockup: coral mark, `ink` word, on `surface` or `cream`. On `ink`, all `cream`.
- **Clear space.** At least one dot diameter on every side of the mark or lockup.
- **Smallest sizes.** Mark 16px (32px for the cream-on-coral tile), lockup 100px wide.
- **Keep the two empty corners empty.** Nothing goes in them. Never add a second colour, rotate, stretch, move the dot, outline, add shadows or effects, or place it on busy patterns or weak contrast.
- **Where it goes.** Top left, or dead centre, nowhere in between. In the app: primary lockup, top left of the `cream` sidebar. Website header: primary lockup, top left, linked to home. App icon: cream on coral, mark only, centred at about 60% of the tile. Favicon: the app icon at 32px, or the coral mark at 16px; never the wordmark. Social avatars: the app icon in a circle. Video and slides: stacked lockup, centred, on `ink` or coral, for end cards and splash screens only.

## Iconography and motion

- Icons are single-ink, filled shapes with rounded joins, in `ink`. Coral only on an icon that is itself the screen's primary action.
- The mic glyph sits in a `coral` disc with a `coral-tint` halo. That's the product's signature control.
- No icon font or SVG icon set was supplied. Use the Lottie files in **Motion** for the animated icons; anything else needs a matching single-ink icon.
- Motion is calm: things rise and settle with an ease-out. The logo animation is in `motion/` (see its README).

## Components

- `Button` for actions. One primary (coral) per view, and none where the mic is the main action; `secondary` for the rest.
- `Logo` for the mark and lockups, on its own ground (coral, espresso or cream).
- `Eyebrow` above feature headlines.
- `Headline` for any two-beat headline.
- `MicButton` for the "talk about your work" entry point.
- `Card` for product windows, result bullets and pricing.
