# User Workflows (Vitality / Smart Food Tracking)

This document outlines the core workflows identified from the Stitch prototype screens for the Vitality application. This is a premium, editorial-style macro and fitness tracker.

## 1. Daily Dashboard Workflow
**Purpose:** The central hub for the user to review their current day's progress.
- **Entry point:** App launch.
- **Components:**
  - **Hero Summary:** Shows remaining daily caloric intake using an asymmetrical circular progress ring and large "Display" typography.
  - **Macro Breakdown:** Three nested cards showcasing Proteins, Carbs, and Fats with smaller progress rings and percentage totals.
  - **Recent Meals:** A list of the current day's meals, employing a "No-Divider" visual grouping with images and calorie counts.
  - **Quick Action FAB:** A floating "+" button positioned above the bottom navbar for rapid entry.

## 2. Barcode Scanner Workflow
**Purpose:** Frictionless dietary logging via package scanning.
- **Entry point:** Bottom navigation bar (Scanner icon) or FAB.
- **Components:**
  - **Camera Viewfinder:** A fullscreen camera view with a clean, ghost-bordered scanning reticle.
  - **Auto-Capture:** Recognizes standard barcodes and queries the nutritional database.
  - **Review Sheet:** A bottom-sheet modal sliding up with the parsed nutritional layout, allowing the user to select the serving size before adding it to their day.

## 3. Smart Search Workflow
**Purpose:** Manual logging via natural language or keyword search.
- **Entry point:** Bottom navigation bar (Search icon).
- **Components:**
  - **Input Field:** Minimalist, rounded input field with an ambient shadow focus state.
  - **Recent & Favorites:** Displays an editorial-style list of frequently consumed items.
  - **Rich Results:** Visual cards showing food items alongside their macro density ratios.

## 4. Meal Analysis Workflow
**Purpose:** AI-driven or visual analysis of complex meals.
- **Entry point:** Part of the extended logging functionality.
- **Components:**
  - **Meal Image Capture:** Allowing users to photograph food.
  - **Inference Summary:** AI breakdown estimating weights and constituents.

## 5. Vitality Core Workflow
**Purpose:** Profile and long-term health metrics management.
- **Entry point:** Bottom navigation bar (Profile/Person icon).
- **Components:**
  - **Trends:** Weekly/Monthly caloric and macro trends, displayed via "Glow-Stroke" line charts and "Vanish Axis" (no Y-axis lines).
  - **Profile Settings:** Adjusting base targets (e.g., maintenance vs. deficit) in a refined form layout without hard borders.
