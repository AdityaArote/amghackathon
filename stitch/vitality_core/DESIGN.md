# Design System Specification: Editorial Vitality

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Kinetic Atelier."** 

In the saturated world of fitness apps, we move away from the "utility-first" spreadsheet look toward a sophisticated, editorial experience. This system treats a user’s health journey as a high-end publication—clean, authoritative, and deeply motivating. We achieve this by rejecting the rigid, boxed-in grids of standard mobile apps in favor of **intentional asymmetry** and **breathable tonal layering**. 

The goal is to make the user feel like they are interacting with a premium wellness concierge rather than a data-entry tool. We use dramatic typography scales and "soft" boundaries to create a flow that feels as organic as the human body itself.

---

## 2. Colors: Tonal Depth over Structural Lines
The palette is rooted in `primary` (#006a2d) for energy and `surface` (#f5f6f8) for a professional, clinical-yet-warm backdrop.

*   **The "No-Line" Rule:** To maintain a premium editorial feel, **1px solid borders are strictly prohibited** for sectioning or containment. We define boundaries exclusively through background shifts (e.g., placing a `surface-container-low` section against a `surface` background). 
*   **Surface Hierarchy & Nesting:** We treat the UI as physical layers of "Fine Paper." 
    *   **Base:** `surface`
    *   **Content Areas:** `surface-container-low` 
    *   **Interactive Cards:** `surface-container-lowest` (pure white #ffffff) to create a natural "lift."
*   **The "Glass & Gradient" Rule:** For floating navigation or high-energy progress modals, use `surface-container-highest` with a 70% opacity and a `24px` backdrop-blur. 
*   **Signature Textures:** Main CTAs and Macro-tracking heroes should utilize a subtle linear gradient from `primary` (#006a2d) to `primary-container` (#6bff8f) at a 135-degree angle. This adds a "soul" and kinetic energy that flat fills lack.

---

## 3. Typography: The Editorial Voice
This system utilizes a dual-font strategy: **Manrope** for high-impact display moments and **Inter** for precision data and body copy.

*   **Display & Headline (Manrope):** These are the "Editorial Voice." `display-lg` (3.5rem) should be used for daily calorie totals or "Big Wins." The tight kerning and geometric nature of Manrope convey authority and modern professionalism.
*   **Title & Body (Inter):** The "Functional Voice." Inter provides the necessary legibility for nutritional labels and workout instructions.
*   **The Hierarchy Strategy:** We use extreme contrast. A `display-md` headline for a workout title might be paired with a `label-sm` in `on-surface-variant` for the duration. This high-low mix is the hallmark of premium digital design.

---

## 4. Elevation & Depth: Tonal Layering
We do not use shadows to create "pop"; we use them to create "atmosphere."

*   **The Layering Principle:** Stack `surface-container` tiers to indicate hierarchy. An inner nutritional breakdown card should be `surface-container-lowest` sitting on a `surface-container-low` page section.
*   **Ambient Shadows:** For elevated elements (like a floating Action Button), use an extra-diffused shadow: `0px 20px 40px rgba(44, 47, 49, 0.06)`. The shadow is tinted with `on-surface` (#2c2f31) to feel like natural light, never a muddy gray.
*   **The "Ghost Border" Fallback:** If a boundary is required for accessibility (e.g., an input field), use the `outline-variant` token at **15% opacity**. This creates a "suggestion" of a box without cluttering the visual field.

---

## 5. Components: Precision & Fluidity

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary-container`), `xl` (1.5rem) corner radius. Typography: `title-sm` (Inter, Bold).
*   **Secondary:** No background. Use a "Ghost Border" (outline-variant at 20%) or a `surface-container-high` background for a subtle tactile feel.

### Circular Progress (Macros)
*   Instead of a simple thin line, use a heavy stroke (12pt) for the background track in `surface-container-highest`. The active track should be `primary` with a "glow" created by a subtle drop shadow of the same color.

### Input Fields
*   **Style:** Minimalist. No bottom line or full box. Use `surface-container-low` as a subtle background fill with `xl` (1.5rem) rounded corners. 
*   **Focus State:** Shift the background to `surface-container-lowest` and add a `2px` "Ghost Border" using the `primary` token at 30% opacity.

### Cards & Lists
*   **The Divider Ban:** Strictly forbid the use of horizontal rules between list items. Instead, use a `16px` or `24px` vertical gap from our spacing scale. 
*   **Nesting:** Group food items within a `surface-container-low` wrapper to visually isolate the meal category (e.g., "Breakfast") from the rest of the feed.

### Signature Component: The "Vitality Card"
A large-format card for daily summaries. Use `surface-container-lowest`, `xl` corner radius, and an asymmetrical layout where the headline (`headline-lg`) is offset to the left and the circular progress indicator bleeds slightly off the right edge, creating a sense of dynamic movement.

---

## 6. Do’s and Don’ts

### Do
*   **Do** embrace negative space. If a screen feels crowded, increase the `surface` area, don't shrink the text.
*   **Do** use "Optical Rounding." Use the `xl` (1.5rem) radius for large cards and `md` (0.75rem) for smaller elements like chips to maintain a harmonious "softness."
*   **Do** use `tertiary` (#006573) for recovery or sleep-related data to provide a "cooling" contrast to the energetic `primary` green.

### Don't
*   **Don't** use 100% black. Always use `on-background` (#2c2f31) for text to keep the contrast high-end and readable.
*   **Don't** use standard Material or iOS "system blue" for links. Use `primary` or `tertiary` to stay within the signature palette.
*   **Don't** use "Drop Shadows" on text. If text is hard to read over an image, use a `surface-dim` gradient overlay instead.