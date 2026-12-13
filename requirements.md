# Requirements Document — Dhruvi Lolariya Portfolio

## 1. Project Overview

A creative editorial portfolio website for Dhruvi Lolariya that resembles an interactive graphic design magazine rather than a traditional developer portfolio. The website should feel like a carefully curated digital journal combining technical work, personal experiences, and experimental typography.

## 2. Design Philosophy

### 2.1 Visual Aesthetic
- Typography-first design inspired by Swiss graphic design, editorial brutalism, and retro poster design
- Bold, imperfect, expressive, intentional, artistic, and sophisticated
- Resembles printed magazines, independent design publications, and graph-paper notebooks
- Risograph and screen-printing aesthetic with paper grain and ink textures

### 2.2 Core Principles
- Custom-designed appearance (never template-like)
- Visual accuracy to reference images
- Consistent Swiss editorial, retro-brutalist aesthetic
- Red-and-white graphic design language
- Typography as the primary visual element

## 3. Functional Requirements

### 3.1 Site Architecture
- **Single-page application** with continuous scrolling experience
- **Three primary chapters:**
  - Chapter 01: Introduction
  - Chapter 02: About Me and Selected Projects
  - Chapter 03: Beyond Academics and Achievements
- **Integrated outro** at the end of Chapter 03

### 3.2 Navigation
- Minimal navigation menu with items:
  - index
  - about
  - work
  - beyond
  - contact
- Smooth scroll to corresponding sections
- Small scroll progress indicator
- Magazine-style chapter numbering

### 3.3 Content Sections

#### 3.3.1 Chapter 01 — Introduction
- Full-screen opening section
- Enormous red lowercase typography: "welcome / to my / portfolio."
- Typography occupies 80-90% of visual space (desktop)
- Custom elongated letterforms with decorative vertical strokes
- Editorial annotations in negative spaces:
  - DHRUVI LOLARIYA
  - MCA STUDENT / DEVELOPER
  - AI & ML ENTHUSIAST
  - AHMEDABAD, INDIA
  - Collection tagline
  - PORTFOLIO — VOL. 01
  - © 2026
- Minimal scroll indicator
- Staggered text reveal animation on load

#### 3.3.2 Chapter 02 — About Me and Selected Work

**About Section:**
- Bold editorial heading: "hello, / i'm dhruvi."
- Supporting statement: "Curious by nature. A developer by choice."
- Asymmetrical two-column layout with portrait and introduction
- Portrait with grainy monochrome or red duotone treatment
- Personal introduction (provided in brief)
- Compact educational timeline:
  - 2025–2027 — Master of Computer Applications, Nirma University
  - Bachelor's in Information Technology

**Skills Section:**
- Title: "my little toolbox."
- Editorial typography composition (no skill bars or percentages)
- Grouped skills:
  - **Programming:** Python, Java, JavaScript, TypeScript, C++
  - **AI and Data:** Machine Learning, NLP, Generative AI, Scikit-learn, LightGBM, Pandas, NumPy, SQL
  - **Development:** React, Node.js, FastAPI, Flask, REST APIs, MongoDB, PostgreSQL
  - **Tools and Technologies:** Git, GitHub, Docker, AWS fundamentals
- Display as compact labels, interactive typography, or subtle horizontal marquee

**Projects Section:**
- Large red/off-white headline: "things / i build."
- Supporting caption: "A selection of experiments, practical solutions and ideas turned into code."
- Editorial case-study layout (not identical card grids)
- Each project contains:
  - Large project number (01–06)
  - Project title
  - Project category
  - Concise description
  - Technology stack
  - Screenshot or technical diagram
  - GitHub repository link
  - Expandable project details (problem, approach, implementation)
- Alternate image and text placement

**Six Projects:**
1. **NewsLens AI** — Multilingual document-processing system (Python, OCR, NLP, Google Gemini)
2. **VoxHire** — AI-powered interview platform (React, TypeScript, Node.js, Express, MongoDB, Deepgram)
3. **The Skills Mirage** — Workforce analysis and career guidance (Python, NLP, Groq, Llama 3.3 70B)
4. **Formula 1 Race Outcome Predictor** — ML project using F1 data (Python, LightGBM, FastF1, Pandas)
5. **Hospital Queue Management System** — Distributed healthcare application (Python, Flask, PostgreSQL, MongoDB, gRPC, Docker, ActiveMQ)
6. **Zepto SQL Data Analysis** — E-commerce dataset analysis (SQL, PostgreSQL, CTEs, Window Functions)

- Large interactive text link at bottom: "there's more on github."

#### 3.3.3 Chapter 03 — Beyond Academics

- Large expressive heading: "beyond / the code."
- Supporting caption: "Because learning doesn't always happen inside a classroom."
- Personal scrapbook combined with editorial magazine spread
- Authentic event photographs (slightly rotated frames)
- Handwritten annotations, certificate images, red ink stamps
- Large numerical typography, small captions

**Three Experiences:**
1. **Cybershadez** — Technical presentation / IoT project
2. **HackOut Hackathon** — Collaboration and problem-solving
3. **Brahma Code Hackathon** — 3rd place achievement (highlight prominently)

**Personal Touch Section:**
- Heading: "not just code."
- Minimal personal statement about interests beyond technology
- Visually intimate with negative space and handwritten annotations

#### 3.3.4 Outro and Contact Section
- Full-screen closing section mirroring opening page
- Deep red background with paper texture
- Enormous off-white typography: "to be / continued."
- Supporting text about being a work in progress
- Large clickable text links:
  - LinkedIn ↗ (https://www.linkedin.com/in/dhruvilolariya/)
  - GitHub ↗ (https://github.com/dhruvi159)
- Configurable email link (activate when provided)
- Downloadable résumé option (activate when provided)
- Editorial footer:
  - DHRUVI LOLARIYA
  - DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.
  - © 2026
- Functional "back to the beginning" link

### 3.4 Animations and Microinteractions
- Staggered typography reveals
- Smooth vertical scrolling
- Scroll-triggered section transitions
- Subtle parallax on oversized decorative typography
- Project images reveal through rectangular masks
- Underline animations on links
- Red-to-off-white colour inversion on hover states
- Subtle movement of editorial annotations
- Slowly moving skill marquee
- Expandable project case studies
- Animated chapter progress indicator
- Smooth back-to-top interaction
- Respect reduced-motion preferences

### 3.5 Responsive Behavior
- Fully responsive on desktop, tablet, and mobile
- Preserve editorial aesthetic across screen sizes
- Responsive typography using CSS clamp()
- Avoid unintended horizontal overflow
- Rearrange oversized typography thoughtfully on mobile
- Scrapbook compositions adapt intelligently

### 3.6 Accessibility
- Keyboard navigable
- Meaningful alt text for images
- Sufficient text contrast ratios
- Semantic HTML structure
- ARIA labels where appropriate
- Reduced-motion support

### 3.7 Performance
- Quick load times
- Lazy loading for non-essential images
- Optimized assets
- Efficient animations

### 3.8 SEO and Metadata
- SEO-friendly metadata
- Favicon
- Social sharing metadata (Open Graph, Twitter Cards)
- Semantic HTML structure

## 4. Visual Design Requirements

### 4.1 Colour Palette
- **Primary Red:** #C90808
- **Off-White Paper:** #F4F3EE
- **Near-Black:** #171717
- **Graph-Paper Grey:** #C4C4BF

### 4.2 Usage Patterns
- Red as dominant expressive colour
- Off-white as primary background
- Alternate between:
  - Red backgrounds with off-white typography
  - Off-white backgrounds with red typography

### 4.3 Textures and Effects
- Subtle paper grain texture
- Printed ink textures
- Thin square graph-paper grid (CSS-generated, not static image)
- Grid applied to selected sections only

### 4.4 Typography System
- **Large expressive headings:** Space Grotesk or Inter Tight
- **Technical labels/navigation/dates:** IBM Plex Mono
- **Readable body content:** Inter
- Oversized, heavy, tightly spaced typography
- Predominantly lowercase headings
- Decorative letters extend beyond containers intentionally
- Maintain readability of essential text

### 4.5 Layout Principles
- Asymmetrical compositions
- Unconventional alignment
- Small editorial annotations
- Large numbers as visual elements
- Thin dividing lines
- Occasional handwritten-style details

### 4.6 Avoid
- Generic gradients
- Glassmorphism
- Neon colours
- Excessive rounded cards
- Generic AI-generated illustrations
- Unnecessary shadows
- Conventional SaaS-style layouts

## 5. Content Requirements

### 5.1 Editable Data Files
- Project information (title, category, description, technologies, GitHub links)
- Extracurricular experiences (event names, descriptions, achievements)
- Personal information (name, location, taglines)
- Contact links (LinkedIn, GitHub, email, résumé)
- Skills categorization

### 5.2 Image Assets Required
- Personal portrait photograph
- Project screenshots or technical diagrams (6 projects)
- Event photographs (Cybershadez, HackOut, Brahma Code)
- Certificate images
- IoT prototype images (if available)

### 5.3 Authenticity Constraints
- Do not invent project screenshots, accuracy scores, user statistics
- Do not invent client testimonials or live deployment links
- Use clearly labelled technical illustrations or replaceable placeholders where authentic screenshots unavailable
- Do not invent event dates, organisers, project names, prize amounts, participation statistics

## 6. Technical Stack Requirements

### 6.1 Core Technologies
- **Framework:** React
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS or custom CSS
- **Animation:** Framer Motion

### 6.2 Component Architecture
Reusable components required:
- Navigation
- HeroSection
- AboutSection
- EducationTimeline
- SkillsMarquee
- ProjectShowcase
- ProjectCaseStudy
- ExperienceSection
- AchievementHighlight
- ContactSection
- Footer
- PaperTexture
- GraphGrid

### 6.3 Deployment
- Deployable to Vercel or Netlify
- Production-ready build configuration
- Environment variable support

## 7. Success Criteria

### 7.1 Visual Fidelity
- Closely matches reference image aesthetic
- Consistent Swiss editorial, retro-brutalist identity
- Every section looks like it belongs to the same publication
- Never resembles a template or generic portfolio

### 7.2 User Experience
- Smooth, intuitive navigation
- Engaging animations that support narrative
- Fast load times
- Works flawlessly on all devices
- Accessible to all users

### 7.3 Content Presentation
- Tells a cohesive story about Dhruvi's journey
- Balances professionalism with creativity
- Memorable and distinctive
- Easy to update and maintain

### 7.4 Technical Quality
- Clean, maintainable code
- Component reusability
- Type safety (TypeScript)
- Performance optimized
- SEO ready

## 8. Constraints and Considerations

### 8.1 Design Constraints
- Must preserve editorial aesthetic on mobile (not simply shrink desktop)
- Oversized typography requires careful responsive treatment
- Graph grid must be CSS-generated
- Animations must respect reduced-motion

### 8.2 Content Constraints
- No fabricated data or statistics
- Use placeholders where authentic assets unavailable
- Keep personal information in editable data files

### 8.3 Technical Constraints
- Build using specified tech stack only
- No prebuilt dashboard or portfolio templates
- No generic component libraries that compromise visual identity

## 9. Future Considerations

### 9.1 Maintainability
- Easy to add new projects
- Simple to update experiences
- Straightforward content editing through data files

### 9.2 Scalability
- Component architecture supports future sections
- Design system accommodates new content types
- Animation patterns can be extended

### 9.3 Configurability
- Email and résumé can be activated when provided
- Social links easily updated
- Personal information centralized

## 10. Deliverables

1. Complete working website with all three chapters
2. All project details and descriptions
3. All extracurricular experiences
4. Closing section with functional contact links
5. Working internal navigation
6. Responsive layouts for all screen sizes
7. Production-ready deployment configuration
8. Structured data files for easy content updates
9. Component library for reusability
10. Documentation for future maintenance

---

**Document Status:** Final  
**Last Updated:** 2026-01-XX  
**Version:** 1.0
