# Implementation Tasks — Dhruvi Lolariya Portfolio

## Overview

This document outlines the complete implementation plan for building the creative editorial portfolio website. Tasks are organized sequentially by chapter and component, ensuring each section is fully functional and responsive before moving to the next.

## Phase 0: Project Setup and Foundation

### Task 0.1: Initialize Project Structure
- [ ] Create Vite + React + TypeScript project
- [ ] Install dependencies:
  - React, React DOM
  - TypeScript
  - Framer Motion
  - React Router (for hash navigation)
- [ ] Set up folder structure:
  ```
  src/
  ├── components/
  ├── data/
  ├── styles/
  ├── assets/
  ├── hooks/
  ├── types/
  └── utils/
  ```
- [ ] Configure TypeScript (strict mode)
- [ ] Configure Vite for optimal build

**Acceptance Criteria:**
- Project runs with `npm run dev`
- TypeScript compilation works
- Hot module replacement functional

### Task 0.2: Set Up Design System Foundation
- [ ] Create CSS variables file (variables.css):
  - Colour palette
  - Typography scale
  - Spacing scale
  - Breakpoints
- [ ] Create CSS reset/normalize
- [ ] Import and configure fonts:
  - Space Grotesk (variable weight)
  - IBM Plex Mono
  - Inter
- [ ] Create base typography styles
- [ ] Set up fluid typography using clamp()
- [ ] Create utility classes for spacing and layout

**Acceptance Criteria:**
- All CSS variables accessible
- Fonts load correctly with fallbacks
- Typography scales responsively
- Base styles applied globally

### Task 0.3: Create Shared Components and Utilities
- [ ] Create GraphGrid component (CSS-based grid pattern)
- [ ] Create PaperTexture component (SVG noise overlay)
- [ ] Create ScrollProgress component (horizontal progress bar)
- [ ] Create useScrollPosition hook
- [ ] Create useInView hook (for scroll animations)
- [ ] Create animation variants library (Framer Motion)
- [ ] Create TypeScript interfaces for data structures

**Acceptance Criteria:**
- GraphGrid renders correctly with configurable size
- PaperTexture applies subtle grain effect
- ScrollProgress tracks scroll position accurately
- Hooks return correct values
- Animation variants defined and typed

### Task 0.4: Create Data Files
- [ ] Create projects.json with all 6 projects
- [ ] Create experiences.json with 3 experiences
- [ ] Create content.json with:
  - Personal information
  - About text
  - Skills categories
  - Educational timeline
  - Contact links
- [ ] Create TypeScript types for all data structures
- [ ] Create data loader utilities

**Acceptance Criteria:**
- All data properly structured
- JSON valid and parseable
- TypeScript types match data structure
- Data imports work in components

---

## Phase 1: Chapter 01 — The Introduction

### Task 1.1: Create HeroSection Component Structure
- [ ] Create HeroSection component file
- [ ] Set up full viewport height layout
- [ ] Implement graph-paper background grid
- [ ] Add paper texture overlay
- [ ] Create responsive container

**Acceptance Criteria:**
- Section fills viewport (100vh)
- Graph grid visible and correctly sized
- Paper texture subtle and performant
- Responsive on all screen sizes

### Task 1.2: Implement Hero Typography
- [ ] Create three-line heading structure:
  - "welcome"
  - "to my"
  - "portfolio."
- [ ] Apply Space Grotesk font with heavy weight
- [ ] Implement fluid typography sizing (80-90% width on desktop)
- [ ] Add tight line-height and negative letter-spacing
- [ ] Create custom decorative stroke elements
- [ ] Position strokes to extend across layout

**Acceptance Criteria:**
- Typography occupies 80-90% width on desktop
- Text is lowercase and bold (800-900 weight)
- Decorative strokes positioned correctly
- Readable on all devices
- No horizontal overflow

### Task 1.3: Add Editorial Annotations
- [ ] Create Annotation component
- [ ] Position annotations in negative spaces:
  - "DHRUVI LOLARIYA" (top left)
  - "MCA STUDENT / DEVELOPER" (left side)
  - "AI & ML ENTHUSIAST" (left side)
  - "AHMEDABAD, INDIA" (right side)
  - "A collection of ideas..." (bottom left)
  - "PORTFOLIO — VOL. 01" (bottom right)
  - "© 2026" (bottom right)
- [ ] Use IBM Plex Mono font
- [ ] Style as uppercase small labels
- [ ] Make responsive (hide some on mobile)

**Acceptance Criteria:**
- All annotations visible on desktop
- Positioned in negative space, not overlapping main text
- Monospace font with proper spacing
- Responsive behavior defined (some hidden on mobile)
- Text is readable and well-contrasted

### Task 1.4: Implement Hero Entrance Animation
- [ ] Create staggered reveal animation for three text lines
- [ ] Use vertical clip-path mask reveal
- [ ] Stagger timing: line 1 → line 2 → line 3
- [ ] Animate grid fade-in after text
- [ ] Animate annotations fade-in after grid
- [ ] Total animation duration: ~1.2s
- [ ] Add reduced-motion support

**Acceptance Criteria:**
- Animation plays on page load only
- Text reveals smoothly line by line
- Timing feels natural and sophisticated
- No janky or jerky motion
- Respects prefers-reduced-motion
- Animation doesn't block interaction

### Task 1.5: Add Scroll Indicator
- [ ] Create ScrollIndicator component
- [ ] Position at bottom center of hero section
- [ ] Animated downward arrow or "scroll" text
- [ ] Subtle bounce or fade animation (loop)
- [ ] Clicking scrolls to next section

**Acceptance Criteria:**
- Indicator visible at bottom of hero
- Animation is subtle and continuous
- Clicking triggers smooth scroll
- Hides when user scrolls past hero

### Task 1.6: Test and Refine Chapter 01
- [ ] Test on desktop (1920px, 1440px, 1280px)
- [ ] Test on tablet (1024px, 768px)
- [ ] Test on mobile (430px, 375px, 320px)
- [ ] Test animation performance
- [ ] Test with slow network (font loading)
- [ ] Verify accessibility:
  - Keyboard navigation
  - Screen reader compatibility
  - Colour contrast
- [ ] Fix any bugs or visual issues

**Acceptance Criteria:**
- Hero looks perfect on all tested screen sizes
- Performance is smooth (60fps animations)
- No layout shift during font loading
- Passes accessibility checks
- No console errors or warnings

---

## Phase 2: Chapter 02 Part A — About Me

### Task 2.1: Create AboutSection Component Structure
- [ ] Create AboutSection component
- [ ] Set up section padding and spacing
- [ ] Add section background (paper white)
- [ ] Create container with max-width

**Acceptance Criteria:**
- Section properly spaced from hero
- Background colour correct
- Content contained and centered

### Task 2.2: Implement About Heading
- [ ] Create heading: "hello, / i'm dhruvi."
- [ ] Use Display font (Space Grotesk)
- [ ] Multi-line typography
- [ ] Red colour
- [ ] Add supporting statement: "Curious by nature. A developer by choice."

**Acceptance Criteria:**
- Heading is bold and visually prominent
- Multi-line break looks intentional
- Supporting statement properly styled
- Responsive typography sizing

### Task 2.3: Create Asymmetric Two-Column Layout
- [ ] Create two-column grid (40% / 60% on desktop)
- [ ] Left column: Portrait image
- [ ] Right column: Introduction text
- [ ] Add portrait image treatment:
  - Grainy monochrome filter OR
  - Red duotone effect
- [ ] Style introduction text with proper typography
- [ ] Make responsive (stack on mobile)

**Acceptance Criteria:**
- Layout is asymmetrical and visually interesting
- Portrait has distinct editorial treatment
- Introduction text is readable (Inter font, proper line-height)
- Columns stack properly on mobile

### Task 2.4: Add Introduction Text
- [ ] Import introduction from content.json
- [ ] Render with proper paragraph spacing
- [ ] Style with body typography (Inter, 1.6 line-height)
- [ ] Add scroll-triggered fade-in animation

**Acceptance Criteria:**
- Text is readable and well-spaced
- Proper typographic hierarchy
- Animation triggers when scrolled into view
- Respects reduced-motion preference

### Task 2.5: Create Educational Timeline
- [ ] Create EducationTimeline component
- [ ] Display education entries:
  - 2025–2027 — Master of Computer Applications, Nirma University
  - Bachelor's in Information Technology
- [ ] Style as compact list with:
  - Monospace dates
  - Thin red divider lines
  - Clean layout
- [ ] Add scroll animation

**Acceptance Criteria:**
- Timeline is visually clean
- Dates use monospace font
- Red dividers are subtle
- Mobile layout is readable

### Task 2.6: Create Skills Section
- [ ] Add heading: "my little toolbox."
- [ ] Create skills categorization:
  - Programming
  - AI and Data
  - Development
  - Tools and Technologies
- [ ] Style as editorial typography composition OR
  - Horizontal marquee
  - Interactive typography
- [ ] NO skill bars or percentage ratings

**Acceptance Criteria:**
- Skills presented creatively, not as typical skill bars
- All skills listed and categorized correctly
- Typography composition is visually interesting
- Responsive layout works on all devices

### Task 2.7: Implement Skills Marquee (Optional Variant)
- [ ] Create SkillsMarquee component
- [ ] Implement infinite horizontal scroll
- [ ] Add red dot separators between skills
- [ ] Duplicate content for seamless loop
- [ ] Pause on hover
- [ ] Respect reduced-motion (no animation if disabled)

**Acceptance Criteria:**
- Marquee scrolls smoothly and infinitely
- No visible seam in loop
- Pause on hover works
- Respects reduced-motion
- Performance is smooth

### Task 2.8: Test and Refine About Section
- [ ] Test responsive layouts
- [ ] Test all animations
- [ ] Verify portrait image treatment
- [ ] Check typography hierarchy
- [ ] Test accessibility
- [ ] Fix any issues

**Acceptance Criteria:**
- About section looks great on all devices
- All animations trigger correctly
- Portrait treatment is visually distinctive
- Passes accessibility tests

---

## Phase 3: Chapter 02 Part B — Selected Projects

### Task 3.1: Create ProjectShowcase Component Structure
- [ ] Create ProjectShowcase component
- [ ] Add section heading: "things / i build."
- [ ] Add supporting caption
- [ ] Set up container for project cards
- [ ] Import projects data

**Acceptance Criteria:**
- Heading is bold and prominent
- Section properly spaced
- Projects data loaded correctly

### Task 3.2: Create ProjectCard Component
- [ ] Create ProjectCard component with props:
  - project data
  - layout direction (image left/right)
- [ ] Implement asymmetrical layout grid
- [ ] Create slots for:
  - Project number (large display typography)
  - Project image
  - Project title
  - Category label
  - Description
  - Technology tags
  - GitHub link
  - Expand button
- [ ] Style with editorial aesthetic

**Acceptance Criteria:**
- Card layout is asymmetrical and interesting
- All content slots render correctly
- Typography hierarchy is clear
- Component accepts layout direction prop

### Task 3.3: Implement Alternating Layout Pattern
- [ ] Project 01 (odd): Image right, content left
- [ ] Project 02 (even): Image left, content right
- [ ] Project 03 (odd): Image right, content left
- [ ] Project 04 (even): Image left, content right
- [ ] Project 05 (odd): Image right, content left
- [ ] Project 06 (even): Image left, content right
- [ ] On mobile: Always stack (image first, then content)

**Acceptance Criteria:**
- Desktop layout alternates correctly
- Mobile always stacks in correct order
- Visual rhythm is pleasing
- No layout issues at any breakpoint

### Task 3.4: Style Project Card Elements
- [ ] Style project number:
  - Display font, --text-display-1 size
  - Weight 900
  - Red colour
  - Position prominently
- [ ] Style project image:
  - Proper aspect ratio (16:9 or 4:3)
  - Object-fit: cover
  - Add subtle border or frame
- [ ] Style title (--text-h1, lowercase)
- [ ] Style category label (monospace, uppercase, small)
- [ ] Style description (body font, readable)
- [ ] Style technology tags:
  - Small pills or inline text
  - Monospace font
  - Red accent
- [ ] Style GitHub link (CTA style with arrow)

**Acceptance Criteria:**
- Project number is visually dominant
- Images are properly sized and cropped
- Typography hierarchy is clear
- Technology tags are readable
- GitHub link is clearly clickable

### Task 3.5: Implement Project Image Reveal Animation
- [ ] Create rectangular mask reveal animation
- [ ] Trigger on scroll into view
- [ ] Duration: 0.6s
- [ ] Easing: cubic-bezier(0.16, 1, 0.3, 1)
- [ ] Add subtle parallax on image (optional)

**Acceptance Criteria:**
- Image reveals smoothly when scrolled into view
- Animation feels polished
- No performance issues
- Respects reduced-motion

### Task 3.6: Create Expandable Project Details
- [ ] Add expand/collapse functionality
- [ ] Create ProjectDetails subcomponent:
  - Problem section
  - Approach section
  - Implementation section
- [ ] Implement smooth height animation (0.4s)
- [ ] Toggle indicator: "Read more ↓" / "Show less ↑"
- [ ] Focus management (keyboard accessibility)

**Acceptance Criteria:**
- Clicking expands/collapses smoothly
- Height animation is smooth (no jank)
- Details content is well-formatted
- Keyboard navigation works (Enter/Space to toggle)
- Focus indicator visible

### Task 3.7: Add Project Data for All 6 Projects
- [ ] Project 01: NewsLens AI
  - Add description, technologies, GitHub link
  - Add details (problem, approach, implementation)
  - Add image placeholder or screenshot
- [ ] Project 02: VoxHire
- [ ] Project 03: The Skills Mirage
- [ ] Project 04: Formula 1 Race Outcome Predictor
- [ ] Project 05: Hospital Queue Management System
- [ ] Project 06: Zepto SQL Data Analysis

**Acceptance Criteria:**
- All 6 projects render correctly
- All data is accurate and complete
- Images load correctly (or placeholders used)
- GitHub links work

### Task 3.8: Add "More on GitHub" Link
- [ ] Create large interactive text link at bottom
- [ ] Text: "there's more on github."
- [ ] Link to: https://github.com/dhruvi159
- [ ] Style as CTA with arrow
- [ ] Add hover animation

**Acceptance Criteria:**
- Link is prominently placed
- Hover animation works
- Opens in new tab
- Visually consistent with design

### Task 3.9: Test and Refine Projects Section
- [ ] Test all 6 projects on desktop
- [ ] Test responsive behavior
- [ ] Test expand/collapse on all projects
- [ ] Test image loading and fallbacks
- [ ] Test all external links
- [ ] Test animations and transitions
- [ ] Verify accessibility
- [ ] Fix any issues

**Acceptance Criteria:**
- All projects display correctly
- Expand/collapse works reliably
- Responsive layouts perfect
- Performance is good with all images
- Passes accessibility checks

---

## Phase 4: Chapter 03 — Beyond Academics

### Task 4.1: Create BeyondSection Component Structure
- [ ] Create BeyondSection component
- [ ] Add heading: "beyond / the code."
- [ ] Add supporting caption
- [ ] Set up scrapbook-style layout container

**Acceptance Criteria:**
- Section properly spaced
- Heading is bold and prominent
- Container ready for scrapbook elements

### Task 4.2: Create ExperienceCard Component
- [ ] Create ExperienceCard component
- [ ] Support two layout variants:
  - Scrapbook (normal experiences)
  - Highlight (achievements)
- [ ] Props:
  - experience data
  - layout type
- [ ] Create slots for:
  - Title
  - Label
  - Description
  - Images
  - Annotations
  - Achievement (optional)

**Acceptance Criteria:**
- Component supports both layout types
- All content slots render correctly
- Flexible enough for different content

### Task 4.3: Implement Scrapbook Layout Style
- [ ] Rotate image frames (-2deg to 3deg random)
- [ ] Polaroid-style image borders
- [ ] Handwritten-style annotations
- [ ] Asymmetric positioning
- [ ] Red stamp overlays (CSS or SVG)
- [ ] Collage-like composition

**Acceptance Criteria:**
- Layout feels organic and scrapbook-like
- Images rotated subtly
- Annotations positioned creatively
- Not too chaotic (still readable)
- Responsive adaptation for mobile

### Task 4.4: Add Experience 01 — Cybershadez
- [ ] Import experience data
- [ ] Render with scrapbook layout
- [ ] Add label: "TECHNICAL PRESENTATION / INTERNET OF THINGS"
- [ ] Add description
- [ ] Add image placeholders (event photo, prototype, certificate)
- [ ] Add handwritten-style annotations

**Acceptance Criteria:**
- Experience renders correctly
- Label is prominent
- Description is readable
- Images positioned well (or placeholders used)

### Task 4.5: Add Experience 02 — HackOut Hackathon
- [ ] Import experience data
- [ ] Render with scrapbook layout
- [ ] Add label: "HACKATHON / COLLABORATION"
- [ ] Add description highlighting teamwork
- [ ] Add image placeholders (team photos, event images)

**Acceptance Criteria:**
- Experience renders correctly
- Teamwork theme emphasized
- Scrapbook layout is visually different from Experience 01

### Task 4.6: Create Achievement Highlight Component
- [ ] Create special layout for achievements
- [ ] Large achievement number display (3rd)
- [ ] Typography-first composition
- [ ] Red typographic treatment
- [ ] "THIRD PLACE / BRAHMA CODE" stamp
- [ ] Certificate/trophy image placement

**Acceptance Criteria:**
- Achievement number is visually dominant
- Layout is distinct from scrapbook style
- Typography is expressive
- Stamp graphic is prominent

### Task 4.7: Add Experience 03 — Brahma Code Hackathon
- [ ] Import experience data
- [ ] Render with highlight layout
- [ ] Large "3rd place" typography
- [ ] Add supporting text about achievement
- [ ] Add certificate image placeholder
- [ ] Add editorial stamp

**Acceptance Criteria:**
- Achievement is prominently highlighted
- Number "3" is the main visual element
- Description explains significance
- Visually celebratory

### Task 4.8: Create Personal Touch Section
- [ ] Add heading: "not just code."
- [ ] Add minimal personal statement
- [ ] Style with plenty of negative space
- [ ] Add handwritten annotations (optional)
- [ ] Keep visually intimate

**Acceptance Criteria:**
- Section is visually distinct and calm
- Personal statement is genuine and readable
- Negative space used effectively
- Feels like a breath before the outro

### Task 4.9: Test and Refine Beyond Section
- [ ] Test all three experiences
- [ ] Test scrapbook layouts on all devices
- [ ] Test achievement highlight
- [ ] Verify image rotations and positioning
- [ ] Test responsive behavior
- [ ] Check accessibility
- [ ] Fix any issues

**Acceptance Criteria:**
- All experiences display correctly
- Scrapbook aesthetic achieved
- Achievement is properly highlighted
- Mobile layouts work well
- Passes accessibility tests

---

## Phase 5: Outro and Contact Section

### Task 5.1: Create OutroSection Component Structure
- [ ] Create OutroSection component
- [ ] Full-screen height (100vh)
- [ ] Deep red background (--primary-red)
- [ ] Paper texture overlay
- [ ] Mirror hero section's visual language

**Acceptance Criteria:**
- Section fills viewport
- Red background bold and striking
- Paper texture applied subtly
- Visual callback to opening hero

### Task 5.2: Implement Outro Typography
- [ ] Create main closing statement:
  - "to be"
  - "continued."
- [ ] Enormous off-white typography
- [ ] Space Grotesk font, heavy weight
- [ ] Similar scale to hero section
- [ ] Multi-line composition

**Acceptance Criteria:**
- Typography is massive and impactful
- Off-white colour contrasts well with red
- Multi-line break is intentional
- Responsive scaling works

### Task 5.3: Add Supporting Text
- [ ] Add text: "Still learning. Still building. Still curious."
- [ ] Add: "This portfolio is a snapshot..."
- [ ] Add: "Let's build something interesting together."
- [ ] Style with body typography (off-white)
- [ ] Center-align or asymmetric positioning

**Acceptance Criteria:**
- Supporting text is readable
- Colour contrast is sufficient
- Positioning complements main typography
- Message is clear and genuine

### Task 5.4: Create Contact Links
- [ ] Create large clickable text links:
  - "LinkedIn ↗"
  - "GitHub ↗"
- [ ] Style with off-white colour
- [ ] Add arrow indicators
- [ ] Hover animation (colour shift or underline)
- [ ] Open in new tab (target="_blank" rel="noopener noreferrer")

**Acceptance Criteria:**
- Links are prominently displayed
- Arrows indicate external links
- Hover states work
- Links open correctly in new tab

### Task 5.5: Add Optional Contact Methods
- [ ] Create email link (configurable)
- [ ] Create résumé download button (configurable)
- [ ] Only display if data provided
- [ ] Style consistently with other links

**Acceptance Criteria:**
- Email link works if configured
- Résumé downloads if file provided
- Hidden gracefully if not configured

### Task 5.6: Create Editorial Footer
- [ ] Add footer text:
  - "DHRUVI LOLARIYA"
  - "DESIGNED WITH INTENTION. BUILT WITH CURIOSITY."
  - "© 2026"
- [ ] Style with monospace font
- [ ] Small size, uppercase
- [ ] Off-white colour
- [ ] Position at bottom of section

**Acceptance Criteria:**
- Footer is visible but subtle
- Typography is consistent with design system
- Copyright year is correct

### Task 5.7: Add "Back to Beginning" Link
- [ ] Create back-to-top button/link
- [ ] Style as text link or small icon
- [ ] Smooth scroll to hero section
- [ ] Position in footer or as floating element

**Acceptance Criteria:**
- Link is easy to find
- Smooth scroll works correctly
- Keyboard accessible

### Task 5.8: Test and Refine Outro Section
- [ ] Test on all screen sizes
- [ ] Test all links (LinkedIn, GitHub, email, résumé)
- [ ] Test back-to-top functionality
- [ ] Verify colour contrast
- [ ] Check typography scaling
- [ ] Test accessibility
- [ ] Fix any issues

**Acceptance Criteria:**
- Outro looks striking and memorable
- All links work correctly
- Typography scales responsively
- Passes accessibility checks (contrast)
- Feels like a cohesive ending

---

## Phase 6: Navigation and Global Features

### Task 6.1: Create Navigation Component
- [ ] Create Navigation component
- [ ] Fixed position at top of viewport
- [ ] Items:
  - index (scroll to hero)
  - about (scroll to about section)
  - work (scroll to projects)
  - beyond (scroll to beyond section)
  - contact (scroll to outro)
- [ ] Monospace typography, lowercase
- [ ] Horizontal layout on desktop
- [ ] Transparent background initially

**Acceptance Criteria:**
- Navigation is fixed and always visible
- All items render correctly
- Typography is consistent
- Layout is clean and minimal

### Task 6.2: Implement Smooth Scroll Navigation
- [ ] Implement smooth scroll to sections
- [ ] 800ms duration with easing
- [ ] Offset for fixed nav height
- [ ] Update active state based on scroll position
- [ ] Keyboard navigation support (tab + enter)

**Acceptance Criteria:**
- Clicking nav items scrolls smoothly
- Active state updates correctly
- No janky scrolling
- Keyboard navigation works

### Task 6.3: Add Navigation Scroll State
- [ ] Detect scroll position
- [ ] Add backdrop blur when scrolled
- [ ] Subtle background tint when scrolled
- [ ] Smooth transition between states

**Acceptance Criteria:**
- Nav starts transparent
- Becomes semi-opaque when scrolled
- Transition is smooth
- Doesn't block content readability

### Task 6.4: Style Navigation States
- [ ] Default state: Transparent, red text
- [ ] Active state: Red underline animation
- [ ] Hover state: Red text colour, underline expands
- [ ] Focus state: Visible focus outline

**Acceptance Criteria:**
- All states visually distinct
- Animations are smooth
- Focus indicators visible
- Hover effects feel responsive

### Task 6.5: Create Mobile Navigation
- [ ] Add hamburger menu button (mobile only)
- [ ] Create full-screen mobile menu overlay
- [ ] Slide-in animation from right
- [ ] Stack nav items vertically
- [ ] Close button
- [ ] Close on item click

**Acceptance Criteria:**
- Hamburger visible only on mobile
- Menu opens smoothly
- Nav items stacked and readable
- Closes correctly
- No layout issues

### Task 6.6: Create ScrollProgress Component
- [ ] Create horizontal progress bar
- [ ] Fixed position at top (below or integrated with nav)
- [ ] 2px height, red colour
- [ ] Width: 0-100% based on scroll position
- [ ] Smooth update

**Acceptance Criteria:**
- Progress bar visible at top
- Updates smoothly as user scrolls
- Accurate progress calculation
- No performance issues

### Task 6.7: Add Chapter Numbering Indicator (Optional)
- [ ] Display current chapter number (01, 02, 03)
- [ ] Update based on scroll position
- [ ] Style as magazine page number
- [ ] Position in corner or nav

**Acceptance Criteria:**
- Chapter number displays correctly
- Updates when entering new chapter
- Styled consistently
- Doesn't obstruct content

### Task 6.8: Test and Refine Navigation
- [ ] Test all nav links
- [ ] Test smooth scroll
- [ ] Test active state updating
- [ ] Test mobile menu open/close
- [ ] Test on all screen sizes
- [ ] Test keyboard navigation
- [ ] Test focus management
- [ ] Fix any issues

**Acceptance Criteria:**
- Navigation works flawlessly
- Smooth scroll is consistent
- Active states accurate
- Mobile menu works perfectly
- Passes accessibility tests

---

## Phase 7: Polish, Performance, and Deployment

### Task 7.1: Implement Loading State
- [ ] Create simple loading state (not full loading screen)
- [ ] Show while fonts load
- [ ] Fade in content when ready
- [ ] Use font-display: swap to prevent blocking

**Acceptance Criteria:**
- No FOUT (Flash of Unstyled Text)
- Minimal loading time
- Content appears smoothly
- No layout shift

### Task 7.2: Optimize Images
- [ ] Compress all images
- [ ] Create WebP versions with fallbacks
- [ ] Generate multiple sizes for responsive images
- [ ] Implement lazy loading on below-fold images
- [ ] Add proper alt text to all images

**Acceptance Criteria:**
- Images load quickly
- Proper formats used
- Lazy loading works
- Alt text is descriptive
- No unnecessary large files

### Task 7.3: Optimize Animations
- [ ] Ensure all animations use GPU-accelerated properties
- [ ] Remove will-change after animations complete
- [ ] Test animation performance on slower devices
- [ ] Verify reduced-motion support
- [ ] Optimize Framer Motion configuration

**Acceptance Criteria:**
- Animations run at 60fps
- No janky or dropped frames
- Reduced-motion works correctly
- No unnecessary repaints

### Task 7.4: Add SEO Metadata
- [ ] Create index.html head metadata:
  - Title
  - Meta description
  - Open Graph tags
  - Twitter Card tags
  - Canonical URL
- [ ] Add favicon (multiple sizes)
- [ ] Add apple-touch-icon
- [ ] Create robots.txt
- [ ] Create sitemap.xml (if needed)

**Acceptance Criteria:**
- All meta tags present
- Social sharing works correctly
- Favicon displays in browsers
- Mobile icons work
- SEO best practices followed

### Task 7.5: Accessibility Audit
- [ ] Run automated accessibility tests (axe, Lighthouse)
- [ ] Manual keyboard navigation test
- [ ] Test with screen reader (NVDA or VoiceOver)
- [ ] Verify colour contrast ratios
- [ ] Check focus indicators
- [ ] Verify ARIA labels
- [ ] Test with zoom (200%)
- [ ] Fix all identified issues

**Acceptance Criteria:**
- Zero critical accessibility issues
- Keyboard navigation complete
- Screen reader announces correctly
- Colour contrast passes WCAG AA
- Focus indicators visible
- Zoom doesn't break layout

### Task 7.6: Cross-Browser Testing
- [ ] Test in Chrome (desktop & mobile)
- [ ] Test in Firefox
- [ ] Test in Safari (desktop & mobile)
- [ ] Test in Edge
- [ ] Test on actual mobile devices (iOS, Android)
- [ ] Fix any browser-specific issues

**Acceptance Criteria:**
- Site works in all major browsers
- No layout issues
- Animations work consistently
- Features degrade gracefully if unsupported

### Task 7.7: Performance Optimization
- [ ] Run Lighthouse performance audit
- [ ] Optimize bundle size (code splitting if needed)
- [ ] Minimize CSS and JavaScript
- [ ] Optimize font loading
- [ ] Add resource hints (preconnect, preload)
- [ ] Compress assets
- [ ] Aim for Lighthouse score > 90

**Acceptance Criteria:**
- Fast load time (< 3s on 4G)
- Lighthouse performance score > 90
- First Contentful Paint < 1.5s
- Time to Interactive < 3s
- No unnecessary JavaScript

### Task 7.8: Create Documentation
- [ ] Create README.md with:
  - Project description
  - Setup instructions
  - Development commands
  - Build instructions
  - Deployment guide
- [ ] Document data file structures
- [ ] Document how to update content
- [ ] Add comments to complex code

**Acceptance Criteria:**
- README is clear and complete
- Setup instructions work
- Content update process documented
- Code is well-commented

### Task 7.9: Deployment Configuration
- [ ] Configure Vite for production build
- [ ] Set up Vercel/Netlify configuration
- [ ] Configure environment variables (if needed)
- [ ] Test production build locally
- [ ] Deploy to hosting platform
- [ ] Configure custom domain (if applicable)
- [ ] Set up HTTPS

**Acceptance Criteria:**
- Production build works correctly
- Site deploys successfully
- HTTPS configured
- Custom domain works (if applicable)
- All routes work

### Task 7.10: Final Quality Assurance
- [ ] Complete walkthrough on deployed site
- [ ] Test all links (internal and external)
- [ ] Test all animations
- [ ] Test all interactive elements
- [ ] Test on multiple devices and browsers
- [ ] Verify responsive layouts
- [ ] Check for console errors
- [ ] Verify analytics (if added)
- [ ] Get feedback and make final adjustments

**Acceptance Criteria:**
- Site is fully functional
- No broken links
- All features work correctly
- Responsive on all devices
- No console errors
- Ready for public launch

---

## Implementation Order Summary

1. **Phase 0:** Foundation (Tasks 0.1 - 0.4)
2. **Phase 1:** Chapter 01 - Hero Section (Tasks 1.1 - 1.6)
3. **Phase 2:** Chapter 02A - About (Tasks 2.1 - 2.8)
4. **Phase 3:** Chapter 02B - Projects (Tasks 3.1 - 3.9)
5. **Phase 4:** Chapter 03 - Beyond (Tasks 4.1 - 4.9)
6. **Phase 5:** Outro and Contact (Tasks 5.1 - 5.8)
7. **Phase 6:** Navigation and Global (Tasks 6.1 - 6.8)
8. **Phase 7:** Polish and Deploy (Tasks 7.1 - 7.10)

## Total Tasks: 70

## Estimated Timeline
- Phase 0: 2-3 hours
- Phase 1: 3-4 hours
- Phase 2: 3-4 hours
- Phase 3: 4-5 hours
- Phase 4: 3-4 hours
- Phase 5: 2-3 hours
- Phase 6: 3-4 hours
- Phase 7: 4-5 hours

**Total Estimated Time:** 24-32 hours

---

## Notes

- Each task includes clear acceptance criteria
- Test and verify each chapter before moving to the next
- Maintain consistency with design.md specifications
- Prioritize visual accuracy over speed
- Keep components reusable and maintainable
- Document any deviations from the original plan

**Document Status:** Final  
**Last Updated:** 2026-01-XX  
**Version:** 1.0
