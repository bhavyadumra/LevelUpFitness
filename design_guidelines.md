# Design Guidelines: Shadow Monarch Fitness RPG Platform

## Design Approach: Reference-Based (Solo Leveling Anime/Gaming UI)

**Primary Inspiration**: Solo Leveling manhwa/anime aesthetic combined with modern gaming dashboards (Genshin Impact UI, League of Legends client)

**Core Principle**: Create an immersive RPG experience where every UI element feels like it belongs in a dark fantasy game world. Users should feel like they're inside the Shadow Monarch's system interface.

---

## Color Palette

### Dark Mode (Default & Primary)
- **Background Base**: 0 0% 5% (deep black with slight warmth)
- **Surface Layers**: 0 0% 8% to 0 0% 12% (elevated panels)
- **Primary Purple**: 270 80% 60% (vibrant mystical purple - main accent)
- **Secondary Purple**: 280 70% 45% (deeper shadow purple)
- **Glow Purple**: 270 100% 75% (luminous highlights for borders/effects)
- **Status Colors**:
  - XP/Success: 150 70% 55% (emerald glow)
  - Energy: 200 90% 60% (cyan electric)
  - Warning: 30 85% 60% (amber alert)
  - Danger: 0 80% 60% (crimson)
- **Text**: 
  - Primary: 0 0% 98% (near white)
  - Secondary: 0 0% 70% (muted gray)
  - Tertiary: 0 0% 50% (subtle details)

### Gradient Applications
- Hero backgrounds: radial-gradient from 270 80% 30% to 0 0% 5%
- Card glows: linear-gradient 270 100% 75% to transparent
- XP bars: linear-gradient 270 80% 60% to 280 90% 50%

---

## Typography

**Font Stack**: 
- Primary: 'Inter', 'Segoe UI', system-ui (clean, modern readability)
- Headings: 'Rajdhani' or 'Orbitron' via Google Fonts (futuristic RPG feel)
- Stats/Numbers: 'Share Tech Mono' (monospace for digital dashboard aesthetic)

**Scale & Hierarchy**:
- Hero Title: text-6xl font-bold tracking-tight (72px)
- Page Headers: text-4xl font-semibold (36px)
- Section Titles: text-2xl font-bold uppercase tracking-wide (24px)
- Stat Labels: text-xs uppercase tracking-widest font-medium (10px)
- Stat Values: text-3xl font-mono font-bold (30px)
- Body: text-base leading-relaxed (16px)

**Text Effects**:
- Glowing text: Apply text-shadow with purple glow on headings
- Uppercase + letter-spacing for all labels and stat names
- Gradient text on hero titles and level indicators

---

## Layout System

**Spacing Primitives**: Use Tailwind units 2, 4, 6, 8, 12, 16 consistently
- Micro spacing: p-2, gap-2 (8px)
- Standard spacing: p-4, gap-4, m-4 (16px) 
- Section padding: py-8 to py-16 (32-64px)
- Major sections: py-16 to py-24 (64-96px)

**Container Strategy**:
- Full viewport sections: w-full with max-w-7xl mx-auto px-4
- Dashboard grids: max-w-6xl with gap-6
- Content cards: Varied widths for visual rhythm

**Grid Patterns**:
- Stats: 2-4 column grid (grid-cols-2 lg:grid-cols-4)
- Missions: Single column with card list
- Dashboard: Asymmetric 2-column (70/30 split for main/sidebar)

---

## Component Library

### Navigation
- Fixed top nav with glass-morphism effect (backdrop-blur-xl bg-black/50)
- Glowing border-bottom: 1px solid purple with shadow
- Floating icons with hover glow transitions
- Player level badge in top-right with pulsing animation

### Hero Section
- Full viewport height (min-h-screen)
- **Hero Image**: Dark fantasy landscape or silhouette of Shadow Monarch with purple energy aura (position: absolute, opacity: 0.3, blend mode: luminosity)
- Centered content with cinematic text reveal animation
- Glowing CTA button with purple gradient background
- Floating particle effects (subtle purple orbs drifting)

### RPG Cards & Panels
- Dark backgrounds (bg-black/40) with glowing purple border (border-purple-500/50)
- Hexagonal corner accents using clip-path or pseudo-elements
- Inner shadow for depth: inset 0 0 20px rgba(purple, 0.1)
- Hover: Intensify glow (border-purple-400 shadow-purple-500/50)

### XP Bar Component
- Height: h-4 with rounded-full
- Background: bg-gray-800/50
- Fill: Gradient from purple to pink with glow shadow
- Animated fill on completion (transition-all duration-700)
- Percentage text overlay in white with drop-shadow

### Stat Cards
- Grid layout with icon + label + animated value
- Large monospace numbers with counting animation
- Small +/- indicators for recent changes (text-green-400)
- Stat icons: Use Material Icons or Heroicons CDN

### Mission Cards
- Checkbox with purple glow when active
- Title in bold with XP value in corner badge
- Progress bars beneath for multi-step missions
- "Complete" button transforms to checkmark with particle burst

### Character Preview Panel
- Central silhouette with glowing outline
- Aura effect: Radial gradient overlay with pulsing animation
- Unlockable cosmetics displayed as small icons below
- Level display as floating badge above head

### Buttons
- Primary: bg-gradient purple with white text, shadow-lg shadow-purple-500/50
- On images: backdrop-blur-md bg-white/10 border border-white/30 (no hover modifications)
- Icon buttons: Circular with glow on hover

### Data Visualizations
- Charts use purple/cyan gradient fills
- Glowing data points and lines
- Dark grid with subtle purple tint
- Animated entry transitions

---

## Animation Strategy

**Key Animations** (using Framer Motion):
- Page transitions: Fade + slight y-translate (0.3s ease-out)
- XP bar fill: Width animation with glow pulse (0.7s)
- Level-up: Scale character panel + purple explosion overlay (1s)
- Mission complete: Checkbox → checkmark morph + card glow flash
- Stat increase: Number count-up with bounce (0.5s)
- Hover glows: Border intensity + shadow spread (0.2s)
- Background particles: Continuous slow drift (3-5s loop)

**Performance**:
- Use transform and opacity for animations
- Limit particle count on mobile
- Intersection Observer for scroll-triggered animations

---

## Page-Specific Layouts

### Home Page
- Cinematic full-screen hero with background image/video
- Animated title: "WELCOME, SHADOW MONARCH"
- Floating energy particles
- Single prominent "BEGIN YOUR ASCENSION" CTA
- 3-section preview: Missions, Stats, Leaderboard (cards with icons)

### Dashboard
- Left sidebar: Character preview + quick stats
- Main area: XP bar at top, mission grid below
- Right panel: Daily streak, achievements, quick actions
- All sections with glowing panel borders

### Missions Page
- Filter tabs for Daily/Weekly/Bonus (purple active state)
- Vertical card list with XP values and complete buttons
- Boss fight cards larger with special border treatment
- Completion animations trigger XP bar update

### Nutrition Tracker
- Simple input cards with icon selectors
- Visual meal timeline (breakfast/lunch/dinner cards)
- Daily summary chart with gradient fills
- Water intake: Animated glass-fill visualization

### Leaderboard
- Ranked list with position badges (#1 gets special crown icon)
- Player cards: Avatar + Stats + Level badge
- Current user highlighted with purple glow
- Animated rank changes (position shift transitions)

### Lore Page
- Story text in centered prose layout (max-w-prose)
- Chapter cards with dramatic images
- Pull quotes in large text with purple accents
- Scroll-triggered reveal animations for paragraphs

---

## Images

**Primary Hero Image**: 
- Dark fantasy warrior silhouette or Shadow Monarch concept art
- Placement: Full background of home hero (absolute positioned, z-0)
- Treatment: Low opacity (0.3), purple color overlay, blur edges

**Mission/Feature Icons**: 
- Use icon libraries for consistent style
- Add purple glow effects via CSS filters

**Character Avatars**: 
- Placeholder silhouettes with gradient overlays
- Unlockable cosmetics as icon badges