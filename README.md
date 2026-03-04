# Day 63: Composting Guide (Environment)

An interactive step‑by‑step guide that helps you turn organic waste into garden gold. Track your progress, learn what to compost, and troubleshoot common issues – all in one place.

## Overview

**Day 63** of the 90 Days Challenge addresses a critical environmental issue: **organic waste ending up in landfills**. When food scraps and yard waste decompose in landfills, they produce methane – a potent greenhouse gas. Composting offers a simple, natural solution: it recycles nutrients back into the soil, reduces methane emissions, and creates free, rich fertilizer for gardens.

This project provides a **complete, interactive composting guide** for beginners and experienced gardeners alike. It breaks the process into five clear steps, each with a description and a checkbox to track progress. Additional reference cards explain what materials are compostable ("greens" vs. "browns") and how to troubleshoot common problems.

All progress is saved in your browser, so you can come back weeks later and see exactly where you left off. The tool is entirely client‑side, requires no internet after the first load, and is completely free.

## Features

### Core Functionality
- **Five‑Step Composting Process** – Clear, actionable steps from choosing a location to harvesting compost.
- **Progress Tracking** – Check off steps as you complete them; a progress bar and friendly message update in real time.
- **Persistent State** – Your progress is saved in `localStorage` – close the browser and come back later, everything is as you left it.
- **Reset Option** – One‑click “reset progress” clears all checkboxes and starts you fresh.
- **Reference Cards** – Quick‑reference lists of “greens” (nitrogen‑rich) and “browns” (carbon‑rich) materials.
- **Troubleshooting Guide** – Common issues and solutions (bad smell, not heating up, pests, slow decomposition).

### User Experience
- **Clean, Earthy UI** – Calming green tones, rounded cards, and friendly emojis create an approachable feel.
- **Mobile‑Responsive** – Works on phones, tablets, and desktops.
- **Offline Ready** – No internet needed after first load.
- **No Accounts or Tracking** – Complete privacy; data never leaves your browser.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Structure and semantics |
| **CSS3** | Styling, responsive grid, progress bar, cards |
| **Vanilla JavaScript** | All logic: checkbox handling, progress calculation, localStorage sync |
| **localStorage** | Persistent client‑side storage of user progress |

The entire application is a single HTML file – no frameworks, no dependencies, no build steps.