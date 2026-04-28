```markdown
# Design System Specification: High-End Editorial Mobile Experience

## 1. Overview & Creative North Star: "The Luminescent Gallery"
This design system is anchored in the concept of **The Luminescent Gallery**. We are not building a utility app; we are building a stage for content. Every element must feel like a curated exhibit, utilizing light, transparency, and vast whitespace to give the user’s content room to breathe.

To move beyond the "template" look, we abandon rigid, boxed-in structures. We embrace **intentional asymmetry**—offsetting typography and using large-scale imagery to break the grid. By layering frosted glass elements over vibrant, dynamic color fields, we create a sense of tactile depth that feels premium, fluid, and alive.

---

## 2. Colors & Surface Philosophy
The palette is built on a sophisticated foundation of muted tones (`background: #fff4f5`) punctuated by energetic bursts of `primary` (#af213a). 

### The "No-Line" Rule
**Explicit Instruction:** You are strictly prohibited from using 1px solid borders to section content. Boundaries must be defined solely through:
- **Tonal Shifts:** Placing a `surface-container-low` component on a `surface` background.
- **Negative Space:** Using the spacing scale to create clear separation.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—stacked sheets of fine paper or frosted glass.
- **Base Layer:** `surface` or `surface-bright`.
- **Level 1 (Sections):** `surface-container-low`.
- **Level 2 (Cards/Interaction):** `surface-container-highest` or `surface-container-lowest`.
Use these tiers to create "nested" depth. An inner container should always be a step higher or lower than its parent to define its importance without a border.

### The "Glass & Gradient" Rule
Floating elements (Navigation Bars, Player Overlays) must use **Glassmorphism**. Combine `surface` with a 20px–40px `backdrop-blur`. 
For high-impact CTAs, use a **Signature Texture**: a subtle linear gradient transitioning from `primary` (#af213a) to `primary-container` (#ff7480). This adds "soul" and prevents the UI from feeling flat or sterile.

---

## 3. Typography: The Editorial Voice
We use **Inter** as our typographic workhorse, but we treat it with editorial intent. The hierarchy is designed to guide the eye through "rhythmic" sizing.

- **Display Scale:** Use `display-lg` (3.5rem) and `display-md` (2.75rem) for hero moments—titles that demand attention. These should have tight letter spacing (-0.02em) to feel authoritative.
- **Headline & Title:** Use `headline-sm` (1.5rem) for section headers. Always pair these with generous top-padding to create "breathing room."
- **Body & Labels:** `body-md` (0.875rem) is for standard information. Use `label-sm` (0.6875rem) in `on-surface-variant` (#804c5c) for metadata, ensuring a high-contrast relationship between primary content and secondary details.

---

## 4. Elevation & Depth
Depth in this system is achieved through **Tonal Layering** and light physics, not heavy drop shadows.

### The Layering Principle
Stacking surface tokens creates a soft, natural lift. Place a `surface-container-lowest` card on a `surface-container-low` background for a clean, sophisticated elevation.

### Ambient Shadows
When an object must "float" (e.g., a playing track card), use an **Ambient Shadow**:
- **Color:** A tinted version of `on-surface` (#4c212f) at 6% opacity.
- **Blur:** Large and diffused (20px to 40px blur radius).
- **Spread:** 0 or negative. 
This mimics natural light dispersion rather than a harsh digital shadow.

### The "Ghost Border" Fallback
If accessibility requires a container boundary, use a **Ghost Border**: The `outline-variant` (#db9cad) token at **15% opacity**. Never use 100% opaque borders.

---

## 5. Components

### Large Media Focal Points (Cards)
- **Rounding:** Use `xl` (1.5rem) for album art and main imagery.
- **Interaction:** On tap, the card should scale down slightly (98%) to simulate a physical "press."

### Buttons
- **Primary:** `primary` background with `on-primary` text. Shape: `full` (pill-shaped).
- **Secondary (Glass):** Semi-transparent `surface` with `backdrop-blur`. For use over dynamic backgrounds.
- **Padding:** 1rem vertical, 2rem horizontal for a luxurious "touch target."

### Inputs & Fields
- **Container:** Use `surface-container-highest` with `sm` (0.25rem) rounding.
- **States:** Focus state uses a `primary` "Ghost Border" (20% opacity) rather than a solid stroke.

### Lists & Navigation
- **Dividers:** Forbidden. Use 16px–24px of vertical whitespace to separate items.
- **Active State:** Use `secondary-container` (#ffc1d1) with `on-secondary-container` (#832148) text for selected items, rounded to `md` (0.75rem).

### Dynamic Glass Overlay (The "Now Playing" Drawer)
- **Background:** `surface` at 80% opacity with a heavy backdrop-blur (50px).
- **Handle:** A small, centered `outline-variant` bar at the top, rounded to `full`.

---

## 6. Do's and Don'ts

### Do:
- **Embrace White Space:** If a screen feels "busy," increase the padding. Space is a premium luxury.
- **Use Dynamic Color:** Allow the background of specific screens to be tinted by the `primary-fixed` or `tertiary-fixed` tokens to match content.
- **Align to the Left:** Use strong left-alignment for typography to maintain an editorial, "newspaper" feel.

### Don't:
- **Don't use pure black (#000):** Use `inverse_surface` (#23020e) for dark elements to keep the palette warm.
- **Don't use 1px dividers:** It breaks the "Luminescent Gallery" feel. Shift the background tone instead.
- **Don't cram icons:** Use the thin-stroke icons with at least 12px of internal padding within their touch targets.
- **Don't use sharp corners:** Except for the screen edge itself, everything should have at least a `sm` (0.25rem) radius to feel approachable.

---
**Director’s Final Note:** 
Always ask yourself: *"Does this feel like an app, or does it feel like a high-end magazine?"* If it feels like an app, remove a border, increase the whitespace, and soften the shadows.```