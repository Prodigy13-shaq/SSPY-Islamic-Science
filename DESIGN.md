# DESIGN.md — SSPY Islamic Science Youth (Space Discovery)

Synthesized from aerospace mission-control aesthetics (**SpaceX**) and high-contrast dark-emerald developer telemetry (**VoltAgent**), tailored to **SSPY Islamic Science Youth (Perintis Youth)**.

## 1. Color Palette
- **Primary Canvas**: `#1D1D1D` (Deep Matte Space) with `#090B0B` 3D void viewport
- **Elevated Surface / Cards**: `#2B2B2B` (Charcoal Panel) & `rgba(43, 43, 43, 0.72)` glassmorphic HUDs
- **Primary Accent**: `#25D162` (Electric Emerald) — active states, telemetry locks, progress indicators, primary CTAs
- **Text Hierarchy**:
  - Primary: `#FFFFFF`
  - Secondary: `#D4D4D4`
  - Muted / Telemetry Labels: `#9CA3AF`
- **Hairline Borders**: `rgba(255, 255, 255, 0.09)` default, `rgba(37, 209, 98, 0.45)` on focus/active

## 2. Typography
- **Display**: `Space Grotesk` — tight tracking (`-0.025em`), bold mission headers
- **Body**: `Inter` — clean 1.6 line-height readability
- **Telemetry / Equations / Eyebrows**: `JetBrains Mono` — uppercase micro-labels, AU distances, physics laws
- **Quranic Arabic**: `Amiri` (`dir="rtl"`) — classical calligraphic clarity

## 3. Motion & Interaction Rules
- Staggered `fadeUp` entrance on view transitions (`cubic-bezier(0.16, 1, 0.3, 1)`)
- Subtle emerald glow pulse on live status indicators (`SYSTEMS NOMINAL`)
- Smooth 3D camera lerp on celestial target lock
- Crisp 1px hairline border transitions (`200ms ease`) — zero cluttered drop shadows
