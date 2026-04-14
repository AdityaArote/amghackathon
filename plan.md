# Implementation Plan: Vitality (Smart Food Tracking)

## Overview
We are building out the "Vitality" fitness application. This project relies on a bespoke design system named **"Editorial Vitality,"** which rejects rigid "SaaS" aesthetics in favor of a curated, high-end editorial experience.

## Technology Stack
- **Framework:** React / Next.js
- **Styling:** Tailwind CSS (configured with the custom `colors`, `borderRadius`, and `fontFamily` tokens extracted from the Stitch build)
- **Animation:** GSAP (for micro-interactions, magnetic buttons, and page transitions)
- **Fonts:** Manrope (Display/Headline) and Inter (Body/Label)
- **Icons:** Material Symbols Outlined

## Phase 1: Foundation & Design System Setup
1. **Initialize Project:** Scaffold the React application and configure `tailwind.config.js` to include the extensive custom color tokens (e.g., `surface-container-lowest`, `inverse-primary`, `primary-dim`).
2. **Typography Setup:** Link Google Fonts for Manrope and Inter. Configure base typography classes in `index.css`.
3. **Global Layout:** Establish the `bg-background` body styling, the `max-w-2xl` constrained width (for mobile-first viewing on desktop), and min-height rules.
4. **Reusable Primitives:** 
   - Define custom Button variants using gradient fills and `surface-container` background shifts.
   - Build a highly modular "Progress Ring" SVG component.

## Phase 2: Core Components Development
1. **Navigation:**
   - **Top Header:** Glassmorphic (`backdrop-blur-xl`) header featuring User Avatar, Brand Mark, and Notification bell.
   - **Bottom Nav:** A rounded glass/floating dock containing Home, Search, Scanner, and Profile routing.
   - **FAB (Floating Action Button):** Gradient background with ambient shadow for adding new meals.
2. **Cards:**
   - Build out the "No-Line" container patterns, utilizing `surface-container-low` to `surface-container-highest` nesting for hierarchy.

## Phase 3: Page Assembly
1. **Daily Dashboard:** Assemble the hero summary, the three-column macro visualization, and the recent meals list. Add GSAP staggered enter-animations.
2. **Smart Search:** Implement the search overlay and results listing.
3. **Barcode Scanner:** Implement the camera UI placeholder and bottom-sheet scanning result modal.
4. **Meal Analysis / Vitality Core:** Build out the secondary state views.

## Phase 4: Polish & Interactivity
1. **Magnetic Interactions:** Add `GSAP` hover and scale effects to all buttons and list items.
2. **Lighting/Shadows:** Refine the "ambient shadows" to ensure no pure-black shadows exist, adhering to the design system's lighting rules.
3. **Data Binding:** Connect the UI to local state or real APIs for real-time macro calculations.
