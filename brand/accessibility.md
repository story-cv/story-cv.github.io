# Accessibility

Every colour pairing in StoryCV, checked against WCAG 2.2 AA. **AA** means 4.5:1 or better, fine for any text. **large** means 3:1 to 4.5:1: only for text 24px+ or bold 19px+, icons and control borders. **no** means never put that text on that background.

## Contrast matrix

| text ↓ / background → | `surface` | `cream` | `sand` | `sunflower` | `sunflower-tint` | `sage-tint` | `coral-tint` | `ink` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ink` | 13.37 AA | 12.65 AA | 9.87 AA | 8.47 AA | 11.37 AA | 11.23 AA | 11.53 AA | 1.00 no |
| `ink-muted` | 5.70 AA | 5.39 AA | 4.21 large | 3.61 large | 4.85 AA | 4.79 AA | 4.91 AA | 2.35 no |
| `coral` | 3.64 large | 3.44 large | 2.68 no | 2.30 no | 3.09 large | 3.05 large | 3.13 large | 3.68 large |
| `coral-deep` | 4.91 AA | 4.64 AA | 3.62 large | 3.11 large | 4.17 large | 4.12 large | 4.23 large | 2.73 no |
| `sunflower` | 1.58 no | 1.49 no | 1.17 no | · | 1.34 no | 1.33 no | 1.36 no | 8.47 AA |
| `sunflower-ink` | 6.37 AA | 6.03 AA | 4.70 AA | 4.04 large | 5.42 AA | 5.35 AA | 5.49 AA | 2.10 no |
| `sage` | 4.78 AA | 4.52 AA | 3.53 large | 3.03 large | 4.06 large | 4.01 large | 4.12 large | 2.80 no |
| `sage-ink` | 6.74 AA | 6.37 AA | 4.97 AA | 4.27 large | 5.73 AA | 5.66 AA | 5.81 AA | 1.98 no |
| `line` | 3.53 large | 3.34 large | 2.61 no | 2.24 no | 3.00 large | 2.97 no | 3.04 large | 3.79 large |
| `white` | · | 1.06 no | 1.35 no | 1.58 no | 1.18 no | 1.19 no | 1.16 no | 13.37 AA |
| `on-coral` (white) on `coral` / `coral-deep` / `sage` | 3.64 large / 4.91 AA / 4.78 AA | | | | | | | |

## The rules that come out of it

**Coral**
- `coral` text only at 24px+ or bold 19px+. Anything smaller (a link, a small label) uses `coral-deep`.
- A primary button in `coral` keeps its label at the `button` style (19px bold). A compact button with a smaller label is filled with `coral-deep` instead.
- Every coral button hovers and presses to `coral-deep`.
- Never coral text on `sand` or `sunflower`. On `sunflower-tint`, `sage-tint`, `coral-tint` and `ink`, coral passes only as large text (24px+).

**Sunflower**
- `sunflower` and `sunflower-tint` are backgrounds only. Text on them is `ink` (8.47:1 and 11.37:1).
- On `ink` (dark marketing sections) `sunflower` may be used as text: 8.47:1.
- Never `ink-muted` on `sunflower` (3.61:1).
- Lines, bars and dots that mean something use `sunflower-ink`, never `sunflower` (1.5:1 on white).

**Sage**
- `sage` was darkened from #64816A to #5E7964 so white on it passes (4.78:1).
- Success text and small icons use `sage-ink`.

**Neutrals and borders**
- `ink-muted` passes on `surface`, `cream`, `sunflower-tint` and `sage-tint`, but not on `sand` (4.21:1) or `sunflower`. On sand, use `ink`.
- `sand` is decorative only. Any border that tells you where a control is (inputs, checkboxes, unselected chips) uses `line` (3.53:1 on white).

**Logo**
- The mark is a graphic, so it needs 3:1 (not the 4.5:1 for text). Every colourway passes: coral on `surface` 3.64, coral on `cream` 3.44, cream on coral 3.44, coral on `ink` 3.68, cream on `ink` 12.65, `ink` on `cream` 12.65, `ink` on `sunflower` 8.47.
- The wordmark is always `ink` or `cream`, never coral, so it passes AA on every ground the logo sits on.
- The mark alone carries the accessible name "StoryCV"; in a lockup the word is the name and the mark is hidden from screen readers.

**Focus**
- The focus ring is a 2px `ink` outline with a 2px offset (13.37:1 on white).
- Inside an `ink` section, the ring turns `cream` (wrap the section in `.scv-on-ink`).

## Never colour alone

About 1 in 12 men has some colour blindness, and coral and sage are almost the same lightness (1.18:1 between them). So colour never carries meaning by itself:

- **Gaps:** a gap gets the `sunflower-tint` highlight **and** a 2px `sunflower-ink` underline (the `.scv-gap` class), plus its label ("Add detail").
- **Success:** always a check icon and a word ("Saved", "Ready to copy") next to the sage.
- **Errors:** an alert icon and a plain sentence in `ink`.
- **Selected states:** a `sunflower-ink` outline or check, not just a fill change.
- **Progress:** a counter in words ("2 of 5 answered") next to any bar.
