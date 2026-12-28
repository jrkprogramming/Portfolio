# Paper editorial restyle — design spec

Status: approved direction (JRK, Dec 25 2026). Reference aesthetic: aicodingdictionary.com
(paper `#EAEAE8`, ink `#1A1A19`, heavy grotesque display, mono micro-labels, hairline rules,
dictionary-entry structure). The current dark/gold three.js look is retuned to live in this
paper world, not removed.

## 1. Goal

Restyle the whole site from dark-gloss to paper-editorial, keep the three.js hero but recast
it as ink-on-paper, and turn the apps section into dictionary entries whose phone screens
become a swipeable "plates" carousel. No new dependencies. No copy changes beyond the plate
captions listed in section 6.

## 2. Tokens

Define as CSS variables in `styles/globals.css` and mirror in `tailwind.config.js`
(`theme.extend.colors`):

| Token     | Value     | Use |
| --------- | --------- | --- |
| `paper`   | `#EAEAE8` | Page background, card/input backgrounds |
| `ink`     | `#1A1A19` | Headings, body text, hairlines' base, focus rings |
| `inksoft` | `#55554F` | Secondary text, mono labels (≥ 4.5:1 on paper) |
| `rule`    | `#C9C9C3` | Decorative hairline borders and dividers |
| `gold`    | `#F7AB0A` | Fills and graphics ONLY: CTA button bg (with ink text), 10px swatch squares, hero bead, one CSS fallback ring. Never as text or small graphics on paper (contrast < 3:1). |
| `danger`  | `#B42318` | Form errors on paper (≥ 4.5:1) |

Body background becomes `paper`, default text `ink`, `color-scheme: light`.
The only full-bleed colour block left on the page is the gold ideas band (section 5).

## 3. Type

- Display and body: keep Familjen Grotesk (`--font-kai`). Display = `font-bold tracking-tight`.
  Hero `h1` is UPPERCASE (the one wordmark moment). Everything else title case.
- Labels, kickers, counters, status tags, plate captions: system mono stack
  (`ui-monospace, "SF Mono", Menlo, Consolas, monospace` as Tailwind `fontMono`),
  UPPERCASE, `letter-spacing: 0.14em`, 11–13px, `text-inksoft`.
- Scale: hero h1 `clamp(2.75rem, 6.5vw, 4.75rem)`; section titles `text-4xl sm:text-5xl`
  (keep `.sectionTitle`); app entry names `text-3xl sm:text-4xl lg:text-[2.75rem]`.
- Spacing stays on the existing 8pt rhythm.

## 4. Header / Hero

- Header: `bg-paper/90 backdrop-blur`, hairline bottom border `rule`. Nav links: mono
  uppercase 12px `text-inksoft`, hover/focus `text-ink` with `underline underline-offset-4`.
  Logo mark stays gold, wordmark text `ink`.
- Hero: remove the black bottom gradient overlay. Kicker line above the h1:
  mono `KAI PRODUCTIONS - SOFTWARE STUDIO`. Sub copy `text-inksoft`.
- CTAs: primary = `.ctaButton` (gold bg, ink text — keep). Secondary `.heroButton` on paper:
  hairline `ink` border, `ink` text, hover/focus fills `ink` with `paper` text.
- The three hero phones stay as "catalogue figures" (dark devices on paper read well).
- `.pulseCircles` CSS fallback: rings `ink` at ~20% opacity; the fourth ring stays gold at 40%.

## 5. Sections

- **Apps** (`components/Apps.tsx` → dictionary entries):
  - Section header: mono kicker `07 ENTRIES — SCREENS SHOW SAMPLE DATA`, then
    `.sectionTitle` "Apps we've built".
  - Each entry separated by a hairline `rule` top border. Meta row (mono): two-digit index
    (`01`), a 10px square swatch in the app's `tone`, status tag in a hairline pill
    (`LIVE NOW` / `PRIVATE BETA` / `CLIENT PILOT`).
  - App name as display heading; `headline` stays as the lede line under it (`text-inksoft`,
    larger body). Definition grid: mono labels `THE PROBLEM` / `WHAT WE BUILT` over the
    existing `problem` / `description` copy.
  - CTA (`.lightButton` logic becomes): live apps = gold `.ctaButton` "Try it";
    others = hairline ink "Request a demo". Keep the existing demo-form wiring and sr-only text.
- **Plates carousel** (new `components/Plates.tsx`, used inside every entry):
  - Strip: full width of the entry, background = the app `tone` mixed to ~9% over paper
    (compute the rgba in TS from the hex — do not rely on `color-mix`), hairline top/bottom.
  - One phone per plate, horizontal `scroll-snap-type: x mandatory`, `scroll-snap-align: center`.
    Phone width ≈ `min(250px, 58vw)`. Hide the scrollbar (`scrollbar-width: none` +
    `::-webkit-scrollbar { display: none }`).
  - Non-active plates: subtle 3D tilt — wrapper `perspective`, plate `rotateY` up to 7°,
    scale 0.96, opacity 0.85, driven from scroll position in a rAF-throttled listener.
    Under `prefers-reduced-motion`: no tilt/scale/opacity change, `scroll-behavior: auto`.
  - Controls: prev/next buttons, 44×44px, hairline `ink` border, ink chevron
    (`@heroicons/react`), disabled state at the ends (40% opacity, `aria-disabled`).
    Mono counter `01 / 03` at the strip's top right, updated on scroll.
  - Caption under the active phone: mono `FIG. 0N — {caption}` from the data.
  - Keyboard: the strip is `role="region"`, `aria-roledescription="carousel"`,
    `aria-label="{app} app screens"`, `tabIndex={0}`; Left/Right arrows move one plate.
  - Mouse: pointer-drag scrolls the strip (pointerType `mouse` only; touch stays native).
  - Images: `next/image`, first plate `eager`, rest `lazy`, keep existing `sizes`/width/height.
- **About**: hairline top, keep copy, `text-inksoft` body, `ink` closing line.
- **Ideas** (`components/IdeaForm.tsx`): keep the full-bleed gold band (brand stamp).
  Form + success cards become `paper` with hairline `ink`/15 borders (success card may invert
  to `ink` bg with `paper` text and gold check). Labels mono uppercase `inksoft`. Inputs:
  `paper` bg, `ink` text, hairline border, focus `border-ink` + ink ring. Errors `danger`.
  Honeypot and all form logic untouched.
- **Footer**: hairline top border, mono 12px `inksoft`, social icons `fgColor` ink.
- **Dashboard** (`pages/dashboard.tsx`): restyle only — cards `paper` with hairline `rule`
  borders, text `ink`/`inksoft`, keep gold accents and every behaviour, stage logic and API
  calls identical. Audit all `text-gray-*`/`bg-zinc-*` classes for contrast on paper.
- `pages/index.tsx`: `theme-color` meta → `#EAEAE8`.
- `README.md`: update the `data/apps.ts` and `public/apps` notes (screens are now a list of
  plates, not "two screens").

## 6. `data/apps.ts`

- `Screen` gains `caption: string` (short, mono-caps-friendly, e.g. `What needs water today`).
- `showcase.screens` changes from `[Screen, Screen]` to `Screen[]`; update the type comment.
- Six to eight screens per app, first = front plate. The order and captions live in
  `data/apps.ts`; FIG text is generated by the component.
- `ai` (optional): headline and detail for the `AI INSIDE` box, a hairline `ink` border under
  the lede. Only for apps that use a model.
- `features`: the `WHAT IT DOES` list under the plates, hairline-topped, 1/2/3 columns.
- Hero keeps using `threads-closet`, `foodies-recipe`, `plant-collection` directly — unchanged.

## 7. `lib/heroScene.ts` — ink on paper

Keep the whole architecture (DOM-measured phones, ripple raycast, visibility pause,
pixel-ratio downgrade, context-lost fallback, reduced-motion still frame). Change only:

- Clear color → paper `#EAEAE8` (opaque).
- `uGold` → `uInk` (`#1A1A19`). Circles material: `AdditiveBlending` → `NormalBlending`
  (additive washes out on light paper). Fragment outputs `vec4(ink, alpha)`:
  rings as ink hairlines (peak alpha ≈ 0.5, dashes unchanged), travelling waves as soft ink
  washes (peak ≈ 0.28), click ripples as ink rings (peak ≈ 0.5, fade over 2s as now),
  centre glow as a faint ink wash (peak ≤ 0.08). Multiply the whole alpha by the existing
  edge `fade`.
- Dots: ink specks — colour `mix(ink@0.25, ink, lit)`, alpha `dot * vFade * (0.35 + lit)`.
- Hoops: `ink` hairlines, target opacity 0.35. Beads: keep gold `#F7AB0A` (brand whisper).
- Rim light: keep the gold `DirectionalLight`, intensity 5 → 2.2. `environmentIntensity`
  0.55 → 0.75. Phone body metal unchanged.

## 8. Accessibility and performance

- WCAG 2.2 AA: every text/background pair on paper ≥ 4.5:1 (gold never as paper text);
  `.focusRing` becomes a 2px `ink` ring, 2px offset; carousel controls ≥ 44×44px;
  visible focus never obscured.
- `prefers-reduced-motion`: no plate tilt, no smooth scroll in the strip, shader still frame
  (existing gate), CSS ring pulses off (existing gate).
- No layout shift: plates strip has a fixed height from the phone aspect; images keep
  explicit width/height.
- Keep the dynamic `import('../lib/heroScene')` — three.js must not block first paint.
- No new npm dependencies.

## 9. Out of scope

- Wordmark intro splash (possible follow-up; deliberately left out to protect first paint).
- Copy rewrites, routing changes, API changes, dashboard behaviour changes.

## 10. Acceptance criteria (all visually checkable)

1. Whole site renders on `#EAEAE8` paper with `#1A1A19` ink; no black page backgrounds remain
   (phone screens and the gold band excepted).
2. All labels/kickers/counters/status tags render in mono caps with wide tracking.
3. Hero: paper-background three.js scene with ink rings, ink click ripples, gold beads;
   phones visible; gold CTA button present. Without WebGL the plain phones + ink CSS rings show.
4. Apps section shows 7 hairline-separated entries with index, swatch, status tag,
   problem/built definitions and correct CTA per status.
5. Every entry has a plates carousel: swipe, drag, arrows and arrow-keys all move plates;
   counter reads `01 / 0N`; caption under the active plate; scroll-snap centres plates.
6. Every app shows six to eight plates, and apps that use a model show the `AI INSIDE` box.
7. Carousel controls are ≥ 44px with visible ink focus rings; disabled state at the ends.
8. At 375px: entries stack, plates swipe, no horizontal overflow. At 1440px: two-column
   entry layout with the plates strip below the definitions.
9. Dashboard remains fully readable (no gray-on-paper), behaviour unchanged.
10. `npm run lint`, `npm test` and `npm run build` all pass.

## Revision: monochrome gray accent (JRK, Dec 27 2026)

The gold accent (`#F7AB0A`) is retired; the palette is now fully monochrome for an
artsy-minimalist, sophisticated read. Direction above stands, with these substitutions
(the `gold` rows and mentions in sections 2 and 4 are superseded):

| Token     | Value     | Use |
| --------- | --------- | --- |
| `accent`  | `#4C4C47` | Replaces `gold`. Fills only: CTA button bg (paper text, hover `#3A3A35`), the ideas band (paper text), dashboard brief tint and active stage pill, hero hoop beads, the fourth CSS fallback ring, logo mark (on paper). Never as text on paper at full strength below 3:1 — it is a fill token. |
| `rim`     | `#9C9C95` | Hero three.js directional rim light only (neutral glint on the metal edges). |

- Logo mark: graphite `accent` on paper (header/footer); favicon/icon K moves to paper
  `#EAEAE8` on the black tile.
- Per-app CTA and the demo-context submit label read **Request Access** (was "Request a
  demo"); the form's demo notice reads "You're requesting access to {app}".
- Plates coverflow recedes in real depth now: side plates tilt up to 10 degrees and sit up
  to 90px behind the strip plane (`translateZ` under the strip's 1200px perspective).
- Cover moment on every load, quoted from aicodingdictionary.com: the wordmark alone on
  paper with a hairline that draws itself, then the page. Plays on every refresh; the
  once-per-session suppression was removed at JRK's direction (Dec 28 2026). Reduced-motion
  visitors skip it entirely via a CSS media query. Approved timing: 3.0s total, wordmark
  rise 0 to 0.6s, hairline draw 0.35 to 0.95s, hold to 2.5s, 0.5s fade.
- `og.png` still carries the old gold logo; regenerating it is a known follow-up.