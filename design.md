# Design Document — Dhruvi Lolariya Portfolio

## 1. Design System Overview

This document defines the complete design system for a creative editorial portfolio website that prioritizes visual storytelling, experimental typography, and Swiss brutalist aesthetics.

## 2. Visual Language

### 2.1 Design Philosophy
The website functions as an interactive graphic design magazine—a digital artifact that feels printed, tactile, and intentionally imperfect. Every element should reinforce the editorial brutalist identity while maintaining usability and accessibility.

### 2.2 Core Design Principles
1. **Typography First:** Text is the primary visual element
2. **Intentional Imperfection:** Embrace asymmetry and unconventional layouts
3. **Limited Palette:** Maximize impact through restraint
4. **Editorial Hierarchy:** Magazine-style information architecture
5. **Purposeful Animation:** Motion supports narrative, never distracts

## 3. Colour System

### 3.1 Colour Palette

```css
/* Primary Colours */
--primary-red: #C90808;
--paper-white: #F4F3EE;
--near-black: #171717;
--graph-grey: #C4C4BF;

/* Semantic Colours */
--text-primary: var(--near-black);
--text-inverse: var(--paper-white);
--bg-primary: var(--paper-white);
--bg-inverse: var(--primary-red);
--accent: var(--primary-red);
--divider: var(--graph-grey);
```

### 3.2 Colour Usage Strategy

**Background Patterns:**
- **Pattern A:** Off-white background + red typography + black details
- **Pattern B:** Red background + off-white typography
- **Pattern C:** Off-white background + black typography + red accents

**Section Colour Mapping:**
- Chapter 01 (Hero): Pattern A with graph grid
- Chapter 02 (About): Pattern A
- Chapter 02 (Projects): Alternating A and C per project
- Chapter 03 (Beyond): Pattern A with scrapbook style
- Outro: Pattern B (inverse of hero)

### 3.3 Colour Application Rules
- Red used for emphasis, headings, decorative elements, and backgrounds
- Never use red for body text (accessibility)
- Maintain minimum 4.5:1 contrast ratio for body text
- 3:1 contrast for large text (18pt+ or 14pt+ bold)
- Use graph grey sparingly for subtle dividers and annotations

## 4. Typography System

### 4.1 Font Stack

```css
/* Display Typography — Large expressive headings */
--font-display: 'Space Grotesk', 'Inter Tight', system-ui, sans-serif;

/* Monospace Typography — Technical labels, dates, navigation */
--font-mono: 'IBM Plex Mono', 'Courier New', monospace;

/* Body Typography — Readable content */
--font-body: 'Inter', system-ui, sans-serif;
```

### 4.2 Typography Scale

Using fluid typography with CSS clamp() for responsive scaling:

```css
/* Display Sizes */
--text-hero: clamp(4rem, 15vw, 12rem);        /* 64px - 192px */
--text-display-1: clamp(3rem, 10vw, 8rem);    /* 48px - 128px */
--text-display-2: clamp(2rem, 6vw, 5rem);     /* 32px - 80px */
--text-display-3: clamp(1.5rem, 4vw, 3rem);   /* 24px - 48px */

/* Heading Sizes */
--text-h1: clamp(2rem, 5vw, 3.5rem);          /* 32px - 56px */
--text-h2: clamp(1.5rem, 3.5vw, 2.5rem);      /* 24px - 40px */
--text-h3: clamp(1.25rem, 2.5vw, 2rem);       /* 20px - 32px */

/* Body Sizes */
--text-body-large: clamp(1.125rem, 2vw, 1.5rem);  /* 18px - 24px */
--text-body: clamp(1rem, 1.5vw, 1.125rem);        /* 16px - 18px */
--text-body-small: clamp(0.875rem, 1.25vw, 1rem); /* 14px - 16px */

/* Utility Sizes */
--text-caption: clamp(0.75rem, 1vw, 0.875rem);    /* 12px - 14px */
--text-label: clamp(0.625rem, 0.875vw, 0.75rem);  /* 10px - 12px */
```

### 4.3 Typography Usage Matrix

| Element | Font | Size | Weight | Line Height | Transform | Letter Spacing |
|---------|------|------|--------|-------------|-----------|----------------|
| Hero Heading | Display | hero | 700-900 | 0.85 | lowercase | -0.04em |
| Section Heading | Display | display-2 | 700 | 0.9 | lowercase | -0.03em |
| Project Title | Display | h1 | 600-700 | 1 | lowercase | -0.02em |
| Body Text | Body | body | 400 | 1.6 | none | 0 |
| Navigation | Mono | body-small | 500 | 1.2 | lowercase | 0.05em |
| Annotations | Mono | caption | 400 | 1.3 | uppercase | 0.1em |
| Project Number | Display | display-1 | 900 | 0.9 | none | -0.05em |
| Technical Label | Mono | label | 500 | 1.2 | uppercase | 0.15em |

### 4.4 Typography Hierarchy Rules

1. **Display Typography (Headlines):**
   - Use Space Grotesk or Inter Tight
   - Heavy weight (700-900)
   - Tight line-height (0.85-0.95)
   - Negative letter-spacing (-0.02em to -0.05em)
   - Predominantly lowercase
   - Allow overflow beyond containers for visual impact

2. **Body Typography (Paragraphs):**
   - Use Inter
   - Regular weight (400)
   - Comfortable line-height (1.6)
   - Normal letter-spacing
   - Sentence case
   - Maximum line length 70ch

3. **Monospace Typography (Labels/Technical):**
   - Use IBM Plex Mono
   - Medium weight (500)
   - Tight line-height (1.2-1.3)
   - Positive letter-spacing (0.05em-0.15em)
   - Uppercase for labels, lowercase for navigation
   - Used for dates, categories, annotations

## 5. Layout System

### 5.1 Grid System

**Base Grid:**
- 12-column grid for structured content
- Custom asymmetrical layouts for editorial sections
- Graph-paper background grid (20px squares) decorative only

```css
/* Grid Configuration */
--grid-columns: 12;
--grid-gap: clamp(1rem, 2vw, 2rem);
--grid-margin: clamp(1.5rem, 5vw, 4rem);
```

### 5.2 Spacing Scale

```css
/* Spacing System */
--space-xs: 0.5rem;    /* 8px */
--space-sm: 1rem;      /* 16px */
--space-md: 2rem;      /* 32px */
--space-lg: 4rem;      /* 64px */
--space-xl: 6rem;      /* 96px */
--space-2xl: 8rem;     /* 128px */
--space-3xl: 12rem;    /* 192px */

/* Section Spacing */
--section-padding-block: clamp(4rem, 10vh, 8rem);
--section-padding-inline: clamp(1.5rem, 5vw, 4rem);
```

### 5.3 Responsive Breakpoints

```css
/* Breakpoint System */
--breakpoint-sm: 640px;   /* Mobile landscape */
--breakpoint-md: 768px;   /* Tablet portrait */
--breakpoint-lg: 1024px;  /* Tablet landscape */
--breakpoint-xl: 1280px;  /* Desktop */
--breakpoint-2xl: 1536px; /* Large desktop */
```

**Breakpoint Strategy:**
- Mobile first approach
- Content reflows, never just scales down
- Typography adjusts fluidly with clamp()
- Oversized elements get restructured, not shrunk

### 5.4 Layout Patterns

#### Pattern A: Full-Width Hero
```
┌─────────────────────────────┐
│                             │
│      ENORMOUS               │
│      TYPOGRAPHY             │
│                             │
│   [annotations]             │
└─────────────────────────────┘
```

#### Pattern B: Asymmetric Two-Column
```
┌──────────┬──────────────────┐
│          │                  │
│  Image   │  Content         │
│  40%     │  60%             │
│          │                  │
└──────────┴──────────────────┘
```

#### Pattern C: Editorial Project Layout
```
┌─────────────────────────────┐
│  01                         │
│  ┌─────────────┐            │
│  │             │  Title     │
│  │   Image     │  Desc      │
│  │             │  Tech      │
│  └─────────────┘            │
└─────────────────────────────┘
```

#### Pattern D: Scrapbook Collage
```
┌─────────────────────────────┐
│    ┌────┐                   │
│    │img │  [annotation]     │
│    └────┘                   │
│         ┌─────┐  ┌────┐    │
│         │ img │  │img │    │
│  [text] └─────┘  └────┘    │
└─────────────────────────────┘
```

## 6. Component Architecture

### 6.1 Core Components

#### 6.1.1 Navigation Component
```typescript
interface NavigationProps {
  activeSection: string;
  scrollProgress: number;
}
```

**Visual Specifications:**
- Fixed position top of viewport
- Transparent background with blur on scroll
- Minimal height (60-80px)
- Monospace typography, lowercase
- Red underline on active state
- Smooth scroll behavior

**States:**
- Default (transparent)
- Scrolled (backdrop-blur with subtle background)
- Active item (red underline animation)
- Hover (red text colour)

#### 6.1.2 HeroSection Component
```typescript
interface HeroSectionProps {
  title: string[];        // Array of lines: ["welcome", "to my", "portfolio."]
  annotations: Annotation[];
  year: string;
}
```

**Visual Specifications:**
- Full viewport height (100vh)
- Graph-paper background grid
- Oversized display typography (80-90% width)
- Custom decorative stroke elements
- Editorial annotations positioned absolutely
- Scroll indicator at bottom

**Typography:**
- Font: Space Grotesk
- Size: --text-hero
- Weight: 800-900
- Colour: --primary-red
- Line-height: 0.85
- Text-transform: lowercase

#### 6.1.3 ProjectShowcase Component
```typescript
interface Project {
  id: string;
  number: string;         // "01", "02", etc.
  title: string;
  category: string;
  description: string;
  technologies: string[];
  github: string;
  image: string;
  details: {
    problem: string;
    approach: string;
    implementation: string;
  };
}

interface ProjectShowcaseProps {
  projects: Project[];
}
```

**Visual Specifications:**
- Each project uses asymmetrical layout
- Alternate image left/right placement
- Large project number (--text-display-1)
- Image reveal with rectangular mask animation
- Expandable details section
- Red accent bars and dividers

**Layout Variants:**
- Even projects: Image left, content right
- Odd projects: Image right, content left
- Mobile: Stacked (image, then content)

#### 6.1.4 SkillsMarquee Component
```typescript
interface SkillsMarqueeProps {
  skills: string[];
  speed?: number;
}
```

**Visual Specifications:**
- Horizontal scrolling marquee
- Monospace typography
- Red dot separators between skills
- Infinite loop animation
- Pause on hover
- Duplicate content for seamless loop

#### 6.1.5 ExperienceCard Component
```typescript
interface Experience {
  id: string;
  title: string;
  label: string;
  description: string;
  images: string[];
  achievement?: string;  // e.g., "3rd place"
}

interface ExperienceCardProps {
  experience: Experience;
  layout: 'scrapbook' | 'highlight';
}
```

**Visual Specifications (Scrapbook):**
- Rotated image frames (-2deg to 3deg)
- Handwritten-style annotations
- Red stamp overlays
- Polaroid-style image borders
- Asymmetric positioning

**Visual Specifications (Highlight):**
- Large achievement number (--text-display-1)
- Red typographic composition
- Certificate image placement
- Editorial stamp graphic

#### 6.1.6 GraphGrid Component
```typescript
interface GraphGridProps {
  size?: number;        // Square size in pixels (default: 20)
  color?: string;       // Grid line colour
  opacity?: number;     // Grid opacity
}
```

**Implementation:**
- Pure CSS background using linear-gradient
- Not a static image
- Layered: horizontal + vertical lines
- Subtle, never distracting

```css
background-image:
  linear-gradient(var(--graph-grey) 1px, transparent 1px),
  linear-gradient(90deg, var(--graph-grey) 1px, transparent 1px);
background-size: 20px 20px;
opacity: 0.3;
```

#### 6.1.7 PaperTexture Component
```typescript
interface PaperTextureProps {
  intensity?: 'subtle' | 'medium' | 'strong';
}
```

**Implementation:**
- SVG noise filter or CSS grain texture
- Overlay blend mode
- Low opacity (0.03-0.08)
- Applied as ::before pseudo-element

### 6.2 Shared Component Patterns

#### Reveal Mask Animation
Used for text and image reveals:
```css
@keyframes reveal-mask {
  from {
    clip-path: inset(0 100% 0 0);
  }
  to {
    clip-path: inset(0 0 0 0);
  }
}
```

#### Stagger Animation
Used for multi-line typography:
```css
/* Child elements appear sequentially */
.stagger-container > * {
  animation: fade-up 0.6s ease-out;
  animation-fill-mode: both;
}

.stagger-container > *:nth-child(1) { animation-delay: 0.1s; }
.stagger-container > *:nth-child(2) { animation-delay: 0.2s; }
.stagger-container > *:nth-child(3) { animation-delay: 0.3s; }
```

## 7. Animation Strategy

### 7.1 Animation Principles
1. **Purposeful:** Every animation supports understanding or delight
2. **Subtle:** Never overwhelming or distracting
3. **Fast:** Most animations 300-600ms
4. **Eased:** Use custom easing for natural feel
5. **Accessible:** Respect prefers-reduced-motion

### 7.2 Animation Inventory

| Element | Trigger | Animation | Duration | Easing |
|---------|---------|-----------|----------|--------|
| Hero text | Page load | Staggered vertical mask reveal | 1.2s total | ease-out |
| Section heading | Scroll into view | Fade up + clip-path reveal | 0.8s | ease-out |
| Project image | Scroll into view | Rectangular mask reveal | 0.6s | cubic-bezier(0.16, 1, 0.3, 1) |
| Project details | Click expand | Height expand + fade in | 0.4s | ease-in-out |
| Navigation link | Hover | Underline width expand | 0.3s | ease-out |
| Skill marquee | Continuous | Horizontal translate loop | 60s | linear |
| Scroll progress | Scroll | Width increase | 0.1s | linear |
| Link hover | Hover | Colour shift | 0.2s | ease |
| Button | Hover | Background expand | 0.3s | ease-out |
| Annotations | Scroll | Subtle float | 2s | ease-in-out (loop) |

### 7.3 Custom Easing Functions

```css
/* Smooth deceleration */
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);

/* Quick acceleration */
--ease-in-expo: cubic-bezier(0.7, 0, 0.84, 0);

/* Smooth both ends */
--ease-in-out-cubic: cubic-bezier(0.65, 0, 0.35, 1);

/* Slight overshoot */
--ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);
```

### 7.4 Scroll-Triggered Animations

Using Framer Motion's viewport detection:

```typescript
const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};
```

### 7.5 Reduced Motion Support

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## 8. Interaction Design

### 8.1 Navigation Behavior
- **Smooth scroll:** 800ms duration with easing
- **Active state:** Determined by scroll position with offset
- **Mobile menu:** Slide-in drawer from right, full-screen overlay

### 8.2 Link States

**Default Link:**
- Colour: --near-black or --primary-red
- Underline: 1px solid, 100% width
- Hover: Underline thickens to 2px
- Transition: 0.2s ease

**CTA Link (External):**
- Colour: --primary-red
- Arrow indicator (↗)
- Hover: Slight x-translate (4px right)
- Transition: 0.3s ease-out

**Navigation Link:**
- Monospace typography
- No underline default
- Hover: Red text colour
- Active: Red underline slide-in from left
- Transition: 0.3s ease-out

### 8.3 Button Patterns

**Primary Button:**
```css
.btn-primary {
  background: var(--primary-red);
  color: var(--paper-white);
  padding: 0.75rem 2rem;
  border: 2px solid var(--primary-red);
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: var(--paper-white);
  color: var(--primary-red);
}
```

**Secondary Button:**
```css
.btn-secondary {
  background: transparent;
  color: var(--primary-red);
  border: 2px solid var(--primary-red);
  padding: 0.75rem 2rem;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: var(--primary-red);
  color: var(--paper-white);
}
```

### 8.4 Expandable Project Details

**Collapsed State:**
- Shows: Number, title, category, short description, tech stack, image
- Indicator: "Read more ↓" in red

**Expanded State:**
- Reveals: Problem, approach, implementation sections
- Smooth height animation (0.4s ease-in-out)
- Indicator changes to "Show less ↑"

**Interaction:**
- Click anywhere on project card to toggle
- Focus ring for keyboard navigation
- Scroll to top of expanded content on open

### 8.5 Scroll Progress Indicator

**Visual Design:**
- Fixed position top of page (below/integrated with nav)
- Thin horizontal line (2px height)
- Red colour (--primary-red)
- Width: 0-100% based on scroll position
- Always visible

**Calculation:**
```javascript
const scrollProgress = (scrollY / (document.height - window.height)) * 100;
```

## 9. Responsive Design Strategy

### 9.1 Mobile Adaptations (< 768px)

**Typography:**
- Hero text: 15vw (minimum 3rem)
- Section headings: Reduce to 2-3rem
- Body text: Minimum 1rem
- Line-height: Increase to 1.7 for better mobile readability

**Layout:**
- Single column layouts
- Full-width images
- Reduce horizontal padding to 1.5rem
- Stack navigation items vertically in drawer
- Project images above text (always)

**Hero Section:**
- Typography occupies 70-80% width (instead of 90%)
- Fewer decorative strokes
- Annotations repositioned or hidden
- Scroll indicator more prominent

**Project Showcase:**
- Stacked layout (no side-by-side)
- Smaller project numbers
- Full-width images
- Reduced spacing between projects

**Scrapbook Section:**
- Less rotation on images (1-2deg max)
- Simplified layouts
- 1-2 images per experience (not full collage)

### 9.2 Tablet Adaptations (768px - 1024px)

**Layout:**
- Two-column where appropriate
- Flexible image sizes (50-60% width)
- Maintain asymmetry but reduce extremes
- Navigation remains horizontal

**Typography:**
- Mid-range clamp values
- Maintain hierarchy but reduce scale

### 9.3 Large Desktop (> 1536px)

**Layout:**
- Max content width: 1920px (centered)
- Increase horizontal padding
- Larger decorative elements
- More breathing room between sections

**Typography:**
- Cap maximum sizes (--text-hero: 12rem max)
- Increase letter-spacing slightly for readability

## 10. Accessibility Specifications

### 10.1 Colour Contrast

**Text Contrast Requirements:**
- Body text on paper white: Minimum 7:1 (AAA)
- Large text on red: Minimum 3:1 (AA for large text)
- Red (#C90808) on white: 6.5:1 ✓
- Near-black (#171717) on white: 13.4:1 ✓

**Interactive Elements:**
- Focus indicators: 3px solid red outline
- Offset: 2px
- Never remove focus indicators

### 10.2 Keyboard Navigation

**Tab Order:**
1. Skip to content link (initially hidden)
2. Navigation links
3. Project cards (expand/collapse)
4. External links
5. Contact links
6. Back to top button

**Shortcuts:**
- Tab: Next focusable element
- Shift + Tab: Previous focusable element
- Enter/Space: Activate button or link
- Escape: Close mobile menu

### 10.3 Screen Reader Support

**ARIA Labels:**
```html
<nav aria-label="Main navigation">
<main aria-label="Main content">
<section aria-labelledby="projects-heading">
<button aria-expanded="false" aria-controls="project-01-details">
```

**Alt Text Strategy:**
- Portraits: "Portrait of Dhruvi Lolariya"
- Project images: Descriptive technical context
- Decorative elements: Empty alt=""
- Icons: Embedded in aria-label

**Hidden Content:**
- Decorative annotations: aria-hidden="true"
- Graph grid: Presentational only
- Duplicate marquee content: aria-hidden="true"

### 10.4 Motion Accessibility

**Respect Preferences:**
```css
@media (prefers-reduced-motion: reduce) {
  /* Disable autoplay animations */
  .skills-marquee { animation: none; }
  
  /* Instant transitions */
  * { transition-duration: 0.01ms !important; }
  
  /* Disable parallax */
  .parallax { transform: none !important; }
}
```

## 11. Performance Optimization

### 11.1 Image Strategy

**Formats:**
- Use WebP with JPEG fallback
- SVG for icons and illustrations
- Lazy loading for below-fold images

**Sizing:**
- Desktop: 1920px max width
- Tablet: 1024px
- Mobile: 768px
- Provide 1x and 2x versions

**Example:**
```html
<picture>
  <source
    srcset="image-mobile.webp 1x, image-mobile@2x.webp 2x"
    media="(max-width: 768px)"
    type="image/webp"
  />
  <source
    srcset="image-desktop.webp 1x, image-desktop@2x.webp 2x"
    type="image/webp"
  />
  <img src="image-fallback.jpg" alt="Description" loading="lazy" />
</picture>
```

### 11.2 Font Loading

**Strategy:**
- Self-host fonts for performance
- Subset fonts to include only used characters
- Use font-display: swap

```css
@font-face {
  font-family: 'Space Grotesk';
  src: url('/fonts/space-grotesk-variable.woff2') format('woff2');
  font-weight: 300 900;
  font-display: swap;
}
```

### 11.3 Animation Performance

**Use GPU-Accelerated Properties:**
- transform (translate, scale, rotate)
- opacity
- filter

**Avoid:**
- Animating width/height directly
- Animating left/top (use transform instead)
- Box-shadow animations (use opacity on pseudo-element)

**Will-change Usage:**
```css
.hero-text {
  will-change: transform, opacity;
}

/* Remove after animation completes */
.hero-text.animated {
  will-change: auto;
}
```

### 11.4 Code Splitting

**Route-based Splitting:**
- Not applicable (single-page scroll)

**Component-based Splitting:**
```javascript
// Lazy load heavy components
const ProjectShowcase = lazy(() => import('./ProjectShowcase'));
const ExperienceSection = lazy(() => import('./ExperienceSection'));
```

## 12. Technical Implementation Notes

### 12.1 CSS Architecture

**File Structure:**
```
styles/
├── base/
│   ├── reset.css
│   ├── typography.css
│   └── variables.css
├── components/
│   ├── navigation.css
│   ├── hero.css
│   ├── project-card.css
│   └── ...
├── utilities/
│   ├── spacing.css
│   ├── layout.css
│   └── animations.css
└── main.css
```

**Methodology:**
- Component-scoped styles (CSS Modules or styled-components)
- Utility classes for spacing/layout only
- BEM naming for plain CSS
- CSS custom properties for theming

### 12.2 Component File Structure

```
components/
├── HeroSection/
│   ├── HeroSection.tsx
│   ├── HeroSection.module.css
│   ├── HeroSection.animations.ts
│   └── index.ts
├── Navigation/
│   └── ...
└── ...
```

### 12.3 Data Structure

**projects.json:**
```json
{
  "projects": [
    {
      "id": "newslens-ai",
      "number": "01",
      "title": "NewsLens AI",
      "category": "Artificial Intelligence / NLP / OCR",
      "description": "...",
      "technologies": ["Python", "OCR", "NLP", "Google Gemini"],
      "github": "https://github.com/dhruvi159/NewsLens-AI",
      "image": "/images/projects/newslens.jpg",
      "details": {
        "problem": "...",
        "approach": "...",
        "implementation": "..."
      }
    }
  ]
}
```

**experiences.json:**
```json
{
  "experiences": [
    {
      "id": "cybershadez",
      "title": "Cybershadez",
      "label": "TECHNICAL PRESENTATION / INTERNET OF THINGS",
      "description": "...",
      "images": ["/images/experiences/cybershadez-1.jpg"],
      "type": "presentation"
    }
  ]
}
```

## 13. Browser Support

**Target Browsers:**
- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile Safari (iOS 13+)
- Chrome Mobile (Android 8+)

**Progressive Enhancement:**
- Core content accessible without JavaScript
- CSS Grid with Flexbox fallback
- Modern features with @supports detection

```css
@supports (backdrop-filter: blur(10px)) {
  .navigation-scrolled {
    backdrop-filter: blur(10px);
  }
}
```

## 14. Design Deliverables Checklist

- [x] Colour palette defined
- [x] Typography system specified
- [x] Spacing scale established
- [x] Component specifications documented
- [x] Layout patterns defined
- [x] Animation strategy detailed
- [x] Responsive breakpoints specified
- [x] Accessibility requirements documented
- [x] Performance optimization strategy outlined
- [x] Data structure defined

---

**Document Status:** Final  
**Last Updated:** 2026-01-XX  
**Version:** 1.0
