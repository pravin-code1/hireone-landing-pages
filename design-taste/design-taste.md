# HireOne Design Taste Specification

> Distilled from 30 Pinterest references searched with **`hiring website design`** (saved in `design-taste/moodboard/pin-01` through `pin-30`).
> Strongest visual benchmarks in the set: **Wrk** (`pin-24`), **Verixa** (`pin-02`), **Teamway** (`pin-21`), **TalentBridge** (`pin-05`), **Onboard** (`pin-03`), **AI Hiring Dashboard** (`pin-15`), **Target HR** (`pin-01`), and **Recruited** (`pin-13`).

---

## 1. Color Palette

The strongest recruitment & hiring product pages avoid sterile flat grey or purple SaaS gradients. They pair warm, paper-like neutrals with authoritative near-black ink, a subtle warm atmospheric backdrop behind the product showcase, and disciplined semantic signal accents.

| Role | Hex | Usage |
| :--- | :--- | :--- |
| **Warm Canvas** | `#FAF8F5` | Primary page background (soft warm off-white inspired by `Verixa` & `Teamway`) |
| **Pure Surface** | `#FFFFFF` | Floating product workspace frames, candidate cards, comparison panels |
| **Subtle Surface** | `#F2EFEA` | Secondary band backgrounds, inset metric strips, unselected pills |
| **Deep Ink** | `#111317` | Primary headlines, primary CTA buttons (`Wrk`, `Verixa`, `Jobgio`), high-contrast dark anchor sections |
| **Muted Ink** | `#525866` | Body paragraphs, candidate metadata, secondary labels |
| **Deep Slate Navy** | `#0E1A24` | Dark contrast sections (workspace explorer, closing CTA band — inspired by `Onboard` & `Wrk` dark testimonial cards) |
| **Primary Accent (Cobalt)** | `#1D4ED8` | Active pipeline highlights, primary interactive focus rings, selected workflow state |
| **Signal Accent (Emerald)** | `#059669` | Verified match scores (`96% match`), shortlist readiness badges, completed checks |
| **Warm Accent (Terracotta / Amber)** | `#D95D37` | Secondary editorial warmth, gap/attention flags (`#D97706`), subtle hero mesh glow (`rgba(217, 93, 55, 0.14)` blended with `rgba(29, 78, 216, 0.08)` like `Wrk` & `Verixa`) |
| **Hairline Border** | `#E6E2DC` | Crisp `1px` structural borders separating cards, tables, and bento tiles |

---

## 2. Typography & Font Pairings

- **Type Feel:** Confident, modern B2B product clarity — tight geometric headlines with crisp UI readability, never overly playful or cartoonish, and never generic system defaults.
- **Primary Pairing (Product-First SaaS — `Wrk` / `Verixa` / `Teamway` vibe):**
  - **Display / Headings:** `'Plus Jakarta Sans'` (`600`, `700`, `800`), tight tracking (`-0.03em` to `-0.035em`), tight line-height (`1.06–1.15`).
  - **Body & UI:** `'Inter'` (`400`, `500`, `600`), `16px–17px` body at `1.6` line-height, max `60–65ch` prose measure.
- **Optional Editorial Variant (Agency / Brand-Led — `TalentBridge` vibe):**
  - **Display Accent:** `'Instrument Serif'` or `'Playfair Display'` paired with `'Plus Jakarta Sans'` / `'Inter'` for agency storytelling without losing SaaS precision.
- **Technical / Metadata Labels:** `'JetBrains Mono'` (`500`, `600`) strictly for step numbers (`01`–`06`), match percentages (`96%`), and pipeline counts (`142 / 142`).

---

## 3. Layout & Spacing

- **Centered Max-Width Container:** `1160px–1200px` with generous horizontal gutters (`24px` mobile, `48px` desktop) and clear vertical breathing room (`88px–104px` section padding).
- **Hero Architecture (`Wrk` + `Verixa` blend):**
  - Top bar with clean wordmark, concise navigation (`3–4` links max), and crisp dark pill/rounded CTA.
  - Centered or asymmetric hero headline (`clamp(2.4rem, 4.5vw, 3.75rem)`), concise 1–2 line lead, high-contrast dual CTAs (`#111317` solid primary + `#FFFFFF` bordered secondary), anchored immediately by a **realistic multi-pane HireOne product workspace** (left stage counts like `Inbox / Screen / Shortlist / Interview`, candidate list, right candidate fit & strengths summary) resting on a soft warm-to-cool ambient backdrop (`Wrk` `pin-24` style).
- **Rhythm Across Sections (Never Repeat the Same Grid Twice in a Row):**
  - **Bento Showcase (`Verixa` `pin-02`):** Mix candidate portrait tiles + live shortlist scorecards + dark insight callout in an asymmetric grid (`2fr 1.2fr` / stacked rows).
  - **Editorial Split (`TalentBridge` `pin-05` / `Target HR` `pin-01`):** Narrative left + hairline `2×2` outcome matrix or stacked pressure list right.
  - **3-Column Product Snippets:** Each capability column embeds a concrete mini-UI fragment (ranking bar, match breakdown, gap flag) instead of generic centered icons.
  - **Numbered Horizontal Pipeline (`01` → `05` / `06`):** Clean stepped flow with generous spacing so directional connectors never collide with card borders.
  - **Dark Interactive Workspace Band:** Deep `#0E1A24` anchor frame with clickable module tabs on the left and a live updating detail stage on the right.

---

## 4. Image & Visual Style

- **Product UI First (`Wrk`, `AI Hiring Dashboard`):** High-fidelity, realistic workspace UI panels showing real candidate names, roles, match context, and pipeline counts rather than abstract vector blobs.
- **Authentic Photography (`Verixa`, `Teamway`, `TalentBridge`):** Warm, natural-light candid workplace/candidate portraits inside rounded `16px` frames with small verified/match chips (`96% match`, `Shortlisted`) anchored cleanly at corners — never cutout stock people pointing at laptops.
- **Restrained Iconography:** Crisp `1.75px` stroke monochrome icons inside subtle tinted containers (`#F2EFEA`), never rainbow multi-colored icons.

---

## 5. Motion & Interaction Vibe

- **Tactile & Restrained (`emil-design-eng` + `apple-design`):**
  - Buttons press smoothly (`translateY(1px)` / `scale(0.98)`) with crisp `150ms cubic-bezier(0.22, 1, 0.36, 1)` transitions.
  - Linked/interactive cards lift `2px` on hover with subtle border sharpening (`#E6E2DC` → `#111317` or `#1D4ED8`).
  - Workspace tabs, hero queue filters, and modal dialogs transition cleanly without bouncy or distracting scroll-jacking.
  - Full `@media (prefers-reduced-motion: reduce)` support.

---

## 6. 5 Things to Avoid (Anti-Patterns Spotted in the Moodboard)

1. **Purple-blue neon SaaS gradients & glowing dark blobs** (seen in `JobHub` `pin-10`) — signals generic template/job-board spam rather than serious B2B recruitment software.
2. **Rainbow pastel icon grids** (every card with a different loud cyan/pink/orange/green icon box) — destroys visual cohesion and authority.
3. **Cutout stock photos of people holding tablets/magnifying glasses** floating over gradients (`JobHub` `pin-10`, `pin-14`) — feels dated and artificial.
4. **Monotonous "cards-on-cards" grids** where every section is 3 or 4 identical rounded rectangles with the same drop shadow.
5. **Overstuffed navbars & fake vanity stat bars** (phone numbers, street addresses, and `"1,00,000+ Candidates"` banners above the hero).
