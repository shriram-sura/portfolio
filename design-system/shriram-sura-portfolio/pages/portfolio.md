# Portfolio V2 Design System Overrides

> **Source:** Refined from `MASTER.md` and UI/UX Pro Max searches (`minimalism-and-swiss-style`, `dialog focus trap keyboard modal`, `reduced motion scroll reveal accessibility`, `nextjs`) combined with Shriram Sura's obsidian/ivory/sage design palette.

## Dual-Theme Semantic Tokens

### Dark Theme (Default)
- `--bg-primary`: `#101114`
- `--bg-secondary`: `#191B1F`
- `--bg-elevated`: `#25282D`
- `--bg-nav`: `rgba(16, 17, 20, 0.96)`
- `--text-primary`: `#F5F3EE`
- `--text-secondary`: `#979BA3`
- `--accent`: `#91C8A9`
- `--accent-ink`: `#101114`
- `--border-subtle`: `rgba(245, 243, 238, 0.10)`
- `--border-strong`: `rgba(245, 243, 238, 0.20)`

### Light Theme
- `--bg-primary`: `#F5F3EE`
- `--bg-secondary`: `#ECE9E2`
- `--bg-elevated`: `#FFFFFF`
- `--bg-nav`: `rgba(245, 243, 238, 0.96)`
- `--text-primary`: `#18191B`
- `--text-secondary`: `#585C63`
- `--accent`: `#28664D`
- `--accent-ink`: `#FFFFFF`
- `--border-subtle`: `#DDDFDA`
- `--border-strong`: `#C2C5BD`

## Typography & Spacing
- **Display / Headings:** `Space Grotesk` (`next/font/google`), tight display tracking (`-0.035em` hero, `-0.02em` headings)
- **Body:** `Inter` (`next/font/google`), `16px` minimum base, `1.6` line-height, `62ch` measure
- **Technical Labels & Metrics:** `JetBrains Mono` (`next/font/google`), `font-variant-numeric: tabular-nums`
- **Breakpoints audited:** `320px`, `375px`, `390px`, `768px`, `1024px`, `1440px`, `1920px`

## Motion & Accessibility Rules (V2)
- **Progressive Enhancement:** Elements never start hidden at `opacity: 0` during SSR or if JS/IntersectionObserver is unavailable.
- **Motion (`motion/react`):** Wrapped in `<MotionConfig reducedMotion="user">`. Staggered 8–16px vertical entrances, reading progress indicator on case studies, sequential architecture diagram reveals, and smooth modal/drawer transitions.
- **Modal Dialogs:** Focus trapped inside dialog (`Tab` / `Shift+Tab`), background marked `inert`, `Escape` closes, focus returns to opener, and scroll position is preserved.
