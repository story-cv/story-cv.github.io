# StoryCV brand update (8 December 2026)

Apply this to the StoryCV site and app. This is a visual refresh: don't change features, flows or copy unless listed here.

## What changed

### 1. Logo (replaces the document mark everywhere)
- New mark, "the turn": two opposite quarters of one circle and a dot, always one colour.
- Wordmark is **StoryCV** (Onest ExtraBold, no dot). "story.cv" is only the domain.
- Primary lockup: coral mark, espresso word, on white or cream.
- Replace header logo, app sidebar logo, favicon, app icons and social images. Files in `logo/`.
- Never recolour into two colours, rotate, stretch, add effects or fill the two empty corners.

### 2. Animated logo (new)
- Lottie intro, 1200x360, 60fps, 3s, on white, cream, espresso, coral, sunflower, plus a transparent one. Files in `motion/`.
- Use it for intro or splash moments. Play once and hold the last frame. For reduced motion, show the static lockup.

### 3. Colour palette
| Token | Hex | Job |
| --- | --- | --- |
| coral | #EE4E34 | Action and logo (same as before) |
| coral-deep | #CF3A20 | Small coral text, hover, pressed |
| coral-tint | #FDEAE7 | Mic halo |
| sunflower | #FFC53D | Attention, fill only |
| sunflower-tint | #FFEBBB | In-app highlighter |
| sunflower-ink | #7A5A0E | Progress, counters, selected outlines |
| sage / sage-ink / sage-tint | #5E7964 / #4A6150 / #E6EDE7 | Success |
| ink (espresso) | #382D25 | Text (replaces near-black) |
| ink-muted | #6E655D | Supporting text |
| surface | #FFFFFF | App work area |
| cream | #FFF8EA | At most one marketing-site highlight per page; app sidebar only |
| sand | #E8DCC8 | Decorative borders |
| line | #958675 | Input and control borders |

- App screens: white work area, cream sidebar only, one coral action per screen (3% of the screen or less).
- Marketing website: about 80% white, at most 5% cream in one highlight section, about 10% espresso for text and footer, about 3% coral, and about 2% sand and sunflower combined. Cards are white with a 1px sand border. The header is white at 96% opacity with a sand bottom border.

### 4. Accessibility and states
- Contrast matrix in `design-system/accessibility.md`.
- Never use colour alone for gaps, success, errors or selection.
- Focus ring: 2px espresso, 2px offset (cream on dark).

### 5. Type, labels, components
- Onest only for StoryCV's own UI. The user's resume keeps its template font.
- Naming: Home, Target job, Career story, Role. Full list in `design-system/labels.md`. Apply to features that already exist; don't build new ones from it.
- Components (Button, Logo, MicButton, Card, Headline, Eyebrow) in `design-system/components/`.

### 6. Words
- Tagline: **For every chapter of your career**
- Retired, remove if found: "For people whose resumes undersell them", "You're not under-qualified. You're under-described.", "Premium help. Not premium pricing.", "for the price of a template".

## Where to start
1. Load `design-system/tokens.css` and map existing theme variables to it.
2. Swap logo, favicon and icons.
3. Apply the colour rules screen by screen, using `design-system/brand-guidelines.md`.
4. List anything you couldn't map before changing it.
