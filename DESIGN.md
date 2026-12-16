# DESIGN.md — SSPY Islamic Science Youth (Discovery & Documentation Portal)

Built on the **Modern SaaS Color Mix** palette with smooth spring motion (`framer-motion`), interactive 3D WebGL space exploration, and structured scientific documentation.

## 1. Color Palette
- **Primary Accent (Electric Violet)**: `#6C63FF` — primary CTAs, active tabs, interactive sliders, cosmic glow highlights
- **Deep Midnight Canvas**: `#121826` — main dark background & 3D observatory frame
- **Elevated Surface**: `#1A2234` / `#1F293D` — documentation panels, lab cards, floating glass HUDs
- **Crisp Ice White**: `#F8FAFC` — high-contrast typography & clean visual hierarchy
- **Secondary Accent (Cosmic Teal)**: `#2EC4B6` — verified badges, telemetry readouts, code highlights, Quranic tadabbur accents
- **Hairline Borders**: `rgba(248, 250, 252, 0.09)` default, `rgba(108, 99, 255, 0.5)` active

## 2. Typography
- **Display**: `Space Grotesk` — bold geometric headlines with `-0.025em` tracking
- **Body & Docs**: `Inter` — crisp documentation readability
- **Code & Telemetry**: `JetBrains Mono` — equations, Python/JS snippets, AU telemetry, binary streams
- **Quranic Arabic**: `Amiri` (`dir="rtl"`) — classical calligraphic clarity

## 3. Motion & UX Principles
- Spring-physics active tab indicator (`layoutId`) and smooth view transitions (`AnimatePresence`)
- Interactive documentation: every scientific concept pairs **Quranic Ayah + Explanation**, **Modern Proof**, **Live Simulator / Code**, and **Club Experiment**
