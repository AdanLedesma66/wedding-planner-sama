# Design System Strategy: The Editorial Romance

## 1. Overview & Creative North Star
**Creative North Star: "The Curated Heirloom"**

This design system rejects the "standard wedding website" template in favor of a high-end editorial experience. It is designed to feel like a bespoke physical invitation or a premium bridal magazine. Instead of rigid grids and heavy borders, we utilize **intentional asymmetry**, **overlapping layers**, and **extreme white space** to evoke a sense of luxury and calm. 

The goal is to move away from "UI components" and toward "digital compositions." Every screen should feel like a curated gallery where high-quality Paraguayan flora and venue imagery breathe through the interface, rather than being confined by it.

---

## 2. Color Palette & Tonal Depth
The palette is a sophisticated interplay of warmth and organic depth. 

*   **Primary (`#795556` Blush Pink):** Used for key accents and emotional connection.
*   **Secondary (`#496455` Deep Forest Green):** Provides the "natural touch" and grounds the airy aesthetic with an authoritative, high-contrast anchor.
*   **Tertiary (`#775a19` Gold Accents):** Reserved for "signature" moments—special icons, tiny labels, or elegant interactive states.
*   **Surface Hierarchy (`#fdf9f2` Champagne):** The core of the experience.

### The Rules of Surface
1.  **The "No-Line" Rule:** 1px solid borders are strictly prohibited for sectioning. Contrast must be achieved through background shifts. For example, a `surface-container-low` section should sit against a `surface` background to define a new content area.
2.  **Surface Nesting:** Treat the UI as stacked sheets of fine vellum. An inner card should use `surface-container-lowest` on top of a `surface-container-low` section to create a soft, natural lift.
3.  **Signature Textures:** Use subtle gradients for Hero backgrounds transitioning from `surface` to `primary-container` (at 10% opacity) to provide a "watercolor" depth that flat hex codes cannot achieve.
4.  **Glassmorphism:** For floating navigation or modal overlays, use `surface` with a `backdrop-blur` of 20px and 80% opacity to allow the rich imagery of weddings to bleed through the interface.

---

## 3. Typography
The typography is the "voice" of the brand—a conversation between the timeless Noto Serif and the modern Manrope.

| Level | Token | Font Family | Size | Character |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | `display-lg` | Noto Serif | 3.5rem | Dramatic, high-contrast, editorial. |
| **Headline** | `headline-md` | Noto Serif | 1.75rem | Romantic and welcoming. |
| **Title** | `title-lg` | Manrope | 1.375rem | Modern, clean, professional. |
| **Body** | `body-md` | Manrope | 0.875rem | Highly readable, generous line-height. |
| **Label** | `label-md` | Manrope | 0.75rem | Uppercase with 0.1rem letter spacing for "Gold" accents. |

**Editorial Tip:** Use `display-lg` for large, single words or short phrases that overlap imagery (e.g., "Always" or "Eternity") to break the standard vertical flow.

---

## 4. Elevation & Depth
In this system, depth is felt, not seen. We move away from the "drop shadow" of the early web.

*   **Tonal Layering:** Avoid shadows for static elements. Use the `surface-container` tiers to create hierarchy. A "High" tier feels closer to the user than a "Low" tier.
*   **Ambient Shadows:** For interactive floating elements (like a booking drawer), use a shadow tinted with `on-surface` (4% opacity) and a 40px blur. This mimics the soft, natural light found in wedding venues.
*   **The Ghost Border:** If a form field or button requires a container for accessibility, use the `outline-variant` token at **20% opacity**. This creates a "whisper" of a boundary that doesn't disrupt the airy feel.

---

## 5. Components & Interaction Patterns

### Buttons
*   **Primary:** A solid fill of `secondary` (`#496455`) with `on-secondary` text. Shape: `md` (0.375rem) roundedness. It should feel stable and grounded.
*   **Tertiary:** Text-only in `primary` with a `label-md` style. When hovered, a 1px `outline-variant` (20% opacity) "Ghost Border" fades in.

### Editorial Cards
*   **Rule:** Forbid divider lines. 
*   **Style:** Use `surface-container-lowest` as the card base. Images within cards should have a `DEFAULT` (0.25rem) corner radius. Use the Spacing Scale `8` (2.75rem) for internal padding to ensure the content "breathes."

### Input Fields
*   **Style:** Minimalist. No background fill. A bottom border only, using `outline-variant` at 40% opacity. Upon focus, the border transitions to `secondary` (Forest Green).
*   **Labels:** Use `label-md` in `tertiary` (Gold) to make the form-filling process feel like filling out a guestbook.

### Signature Component: The "Image Vellum"
*   A layout component where a high-resolution image of a venue is partially overlaid by a `surface` container (Glassmorphism applied). The text inside uses `display-md` and `body-lg`, creating a layered, 3D effect.

---

## 6. Do’s and Don'ts

### Do:
*   **Use Asymmetry:** Place a heading on the left and the body text on the right with a large gap (Spacing `16`).
*   **Embrace White Space:** If you think a section needs more room, use Spacing `24` (8.5rem) between sections.
*   **Use Imagery as UI:** Let a photo of a Paraguayan sunset provide the "background color" for a section.

### Don't:
*   **Don't use "Pure Black":** Use `on-surface` (`#1c1c18`) for all text to keep the look soft and expensive.
*   **Don't use 100% Opaque Dividers:** They cut the flow. If you need a separator, use a `surface-container-high` block of 1px height or simply more white space.
*   **Don't over-round corners:** Avoid "Pill" shapes for everything. Stick to `md` (0.375rem) to maintain a sense of structured elegance.

---

## 7. Spacing Logic
The spacing scale is non-linear to encourage dramatic shifts in density.
*   **Micro-spacing (1-3):** For internal component relationships (label to input).
*   **Macro-spacing (12-24):** For section breathing room. 
*   **Pro Tip:** Use Spacing `20` (7rem) as your default vertical margin between major storytelling blocks to maintain the "Airy" stylistic requirement.