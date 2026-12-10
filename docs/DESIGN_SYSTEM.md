# Design system

Use a dark and light editorial interface with an asymmetric hero, generous spacing and restrained gradients. Instrument Sans and Instrument Serif are typography candidates. Confirm licensing and serve only required subsets. Show a labeled portrait placeholder before the portrait arrives. Project cards may use typographic covers. Creative previews require actual owner-supplied work.

| Role | Dark candidate | Light candidate |
| --- | --- | --- |
| Canvas | #0B1220 | #F8FAFC |
| Surface | #121D30 | #FFFFFF |
| Text | #F1F5F9 | #101828 |
| Secondary text | #B6C2D5 | #475569 |
| Accent | #83ADFF | #174FD2 |

Use tokenized spacing with a 4 px base and fluid, bounded typography. Start with one column, introduce two-column card groups at tablet widths, and use an asymmetric grid for selected desktop sections. Preserve reading order. Follow system theme initially and persist explicit choices. Apply the theme before paint.

Use text alongside status colors. Provide visible focus and keyboard access to navigation and dialogs. Escape closes previews and restores entry focus. Avoid autoplay. Respect reduced motion, and verify contrast for the rendered components in both themes.

## Phase 1 implementation notes

Inter Variable and Space Grotesk Variable are bundled locally. The shell uses midnight #080D19, navy #111C30, blue #2563EB for primary buttons, and accessible blue variants for links and focus on each canvas. The development-only showcase demonstrates token swatches, spacing, typography, controls and portfolio component foundations. Navigation uses a native modal dialog below 1120 px, with Escape, focus restoration and automatic close after link activation.
