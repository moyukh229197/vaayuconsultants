# Vaayu.com — Website Architecture & Implementation Plan

A comprehensive multidisciplinary civil engineering & infrastructure consultancy web platform for **Vaayu Engineering Consultants (`Vaayu.com`)**, modeled after [Aarvee Associates (`aarvee.com`)](https://www.aarvee.com/) and built with **React, TypeScript, Tailwind CSS v4, and Motion (`motion/react`)**.

## Key Architecture
- **Routes:** `/` (Home), `/sectors`, `/services`, `/projects`, `/about`, `/careers`, `/contact`
- **Sectors:** Highways & Expressways, Railways & Metro, Bridges & Viaducts, Buildings & Towers, Tunnels & Geotech, Water & Environment, Ports & Aviation, Power & Renewables
- **Design System:** Structural Slate (`#090F16`), Alabaster (`#F8FAFC`), Precision Amber (`#D97706`), Blueprint Cyan (`#0EA5E9`), `Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono`
- **Motion:** GPU-composited animations via `motion/react` with `<MotionConfig reducedMotion="user">`, shared-layout tab pills, scroll-driven parallax, and animated telemetry counters.
- **Accessibility:** Semantic landmarks, skip-to-content link, single `<h1>` per page, native `<dialog>` modals, and blur/submit accessible form validation.
