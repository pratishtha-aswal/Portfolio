# Portfolio — Threshold Build Instructions

*A complete blueprint for building a single-screen, password-gated portfolio that opens into a private deck. Reusable for any subject. Follow every line — every value is deliberate.*

---

## 1. Concept

The site is one screen — a threshold. The subject's public presence: name, title, one sentence. Nothing else. The work lives behind a gate. The password is the invitation; the deck is the evidence.

**Voice rule:** Minimal words. Each word precise, relevant, quiet. Not sharp — elegant. No skills lists, no socials, no email, no education on the public face. History is carried in a three-item footer.

---

## 2. The Room — Gallery Light

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F6F4EF` | Page ground — warm, like good paper |
| `--ink` | `#1A1917` | Primary text — soft black, not pure |
| `--ink-soft` | `#6B675F` | Meta, footer, labels |
| `--hairline` | `rgba(26,25,23,0.14)` | All rules — 1px, quiet |
| `--copper` | `#C4572E` | **The only accent. Used once — the gate sentinel.** Never anywhere else |

**Rule:** Everything is black-on-paper. The copper appears only as a 5px dot, only while the password field is focused.

---

## 3. Type

Two families, two voices:

| Role | Font | Weight / Style | Usage |
|---|---|---|---|
| **The First Voice** | Playfair Display | 400 (roman), large | The name — the only element allowed to feel deliberate |
| **The Second Voice** | Playfair Display | 400 Italic | The one-sentence identity statement |
| **The Meta Voice** | Manrope | 500–600, uppercase, wide tracking | Title, labels, footer, "Enter" |

- Load both from Google Fonts: `Playfair Display ital 400,500` + `Manrope 300;400;500;600`.
- Render settings: `-webkit-font-smoothing: antialiased`, `text-rendering: optimizeLegibility`.
- Name size: `clamp(2.9rem, 8vw, 5.25rem)`, line-height `1.04`, letter-spacing `-0.015em`.
- Statement size: `clamp(1.15rem, 2.6vw, 1.45rem)`, line-height `1.62`, italic.
- Meta size: `0.72rem`, letter-spacing `0.22em`, uppercase.
- Footer size: `0.62rem`, letter-spacing `0.18em`, uppercase.
- Micro-label ("PASSWORD"): `0.68rem`, letter-spacing `0.26em`, uppercase.

Mix serif and sans only in the prescribed roles. No weight drama — the hierarchy is size and voice, not boldness.

---

## 4. Composition — One Screen, Nothing Scrolls

```
┌──────────────────────────────────────────────┐
│                                              │
│         PRATISHTHA ASWAL          ← Playfair │
│         Product Design Manager    ← Manrope  │
│                                              │
│         Design leadership,        ← Playfair │
│         practiced across teams     italic    │
│         and outcomes.                        │
│                                              │
│         ─── hairline ───                     │
│                                              │
│         PASSWORD                             │
│         ______________________ ·              │
│                       (copper dot on focus)  │
│                                              │
│ 12+ YEARS · EMPLOYER · STUDIO      © 2026   │
└──────────────────────────────────────────────┘
```

- Content column: max-width `540px`, vertically centred.
- Page padding: `clamp(2rem, 5vw, 4rem)`.
- Gap between identity and access: `clamp(2.25rem, 5vh, 3.5rem)`.
- **Nothing scrolls.** The browser is locked (`overflow: hidden`).
- H1 = name. One sentence = paragraph, three lines, each in its own line-mask.

---

## 5. Copy Framework

### The name
`[First] [Last]` — Playfair, roman.

### The title line
`[Current Role] — [Current Company]` — Manrope, uppercase, meta voice.
*Example: `Product Design Manager — Adobe`.*

### The one sentence — identity-led
Three lines. Structure:

```
[Role],                       → "Design leadership,"
practiced across [A]          → "practiced across teams"
and [B].                      → "and outcomes."
```

The pattern: **what she is** → **how she practices it** → **what it produces**.
Choose words that are true of her specifically, not generic to all designers.

Approved examples:
- *Design leadership, practiced across teams and outcomes.*
- *Design leadership, refined across a decade of practice.*

**Word rules:**
- "Practiced" / "refined" — carries years of discipline without stating the number.
- Avoid sharp words (drive, deliver, impact, scale). Prefer quiet ones (practice, clarity, intent, care).
- Two lines max for the predicate. Three lines total incl. the comma line.

### The footer
`[X]+ Years · [Employer] · [Long-standing studio]`  +  `© [year]`
*Example: `12+ Years · Adobe · Think Design`*

That is the **entire** history, in nine words. No more.

---

## 6. Motion Language — The Play

One global easing curve: `cubic-bezier(0.22, 1, 0.36, 1)` — long, settling, soft. No bounce, no loops, no springs. Every animation ends still.

### Load sequence (≈2.05s total)

| # | Moment | Duration | Delay | Effect |
|---|---|---|---|---|
| 1 | Blank paper | — | 0.40s | Nothing but the warm ground. A breath. |
| 2 | The name | 0.90s | 0.40s | Line-mask reveal — prints upward, the only deliberate moment |
| 3 | (silent pause) | — | — | 0.15s of stillness |
| 4 | Title (meta) | 0.60s | 1.45s | Crossfade in, linear |
| 5 | Statement line 1 | 0.85s | 1.65s | Line-mask reveal |
| 6 | Statement line 2 | 0.85s | 1.78s | Line-mask reveal |
| 7 | Statement line 3 | 0.85s | 1.91s | Line-mask reveal |
| 8 | Gate & hairline | 0.80s | 2.05s | Whole access zone crossfades |

### Line-mask technique
Each line lives in a `span` with `overflow: hidden`. Inner span starts `translateY(115%)`, animates to `0` with the global ease. Add `padding-bottom: 0.08em` + negative margin to avoid descender clipping.

### The gate
- Label: *PASSWORD* — Manrope small caps, meta voice.
- Input: transparent, hairline underline (`--hairline`), no box, no border radius. Caret colour: `--copper`.
- On focus: underline deepens to `rgba(26,25,23,0.45)`, the **copper dot** fades + scales in (5px circle), and *ENTER* fades in to the right (uppercase, tracked, ink). On blur: all three retreat.
- **Wrong password:** one shake — `translateX: 0 → -4px → 3px → -2px → 0`, 0.45s. Then silence. No repeated rattling.
- **Correct password:** a full-screen sheet lifts from the bottom, carrying the viewer into the deck (0.95s, global ease).

### Reduced motion
Set all animation durations to `0` when `prefers-reduced-motion: reduce`. No fade, no lift — instant states.

---

## 7. The Deck (behind the gate)

- Ink `#1A1917`, paper text `#F6F4EF`.
- Top: subject's name in Playfair italic, small.
- Centre: deck title in Playfair (`clamp(2.4rem, 6vw, 4rem)`), sub-note in Manrope at `rgba(246,244,239,0.45)`.
- Footer: a *Return* affordance (returns to the gate, refocuses the input) + `© [year]`.
- This is where the selected work lives. It is intentionally a placeholder in this build.

---

## 8. Tech & Quality Bar

- **Stack:** React + Vite + `motion` (import from `motion/react` — not `motion`). No CSS framework — hand-set CSS in a `:root` token layer.
- **Fonts:** Google Fonts, preconnected, `display=swap`.
- **Accessibility:** semantic `label` for the input, `aria-label` on the gate, `role="alert"` on the error, focus visible, `prefers-reduced-motion` honoured, `aria-hidden` toggles on both layers.
- **Selection colour:** `rgba(196,87,46,0.16)` — copper, barely there.
- **Verification:** `npm run build` must pass. Target: well under 100 KB gzipped JS.

---

## 9. Checklist — done when all true

- [ ] One screen. No scroll. Even on small phones.
- [ ] Copper appears exactly once — the gate dot on focus. Nowhere else.
- [ ] The load play completes in ≈2 seconds and feels like breathing, not theatre.
- [ ] The one sentence is true to the subject, and every word earns its place.
- [ ] Footer: `[X]+ Years · [Employer] · [Long-standing studio]` + year.
- [ ] Wrong password: one shake. Right password: full-screen lift.
- [ ] Reduced motion: everything instant, nothing broken.
- [ ] Build passes. Fonts load. Nothing lags.

---

*The site is a door. The work is the room. Respect the threshold.*