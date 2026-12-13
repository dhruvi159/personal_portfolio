# Dhruvi Lolariya — Portfolio

A creative editorial portfolio website designed with Swiss brutalist aesthetics, combining bold typography, red-and-white design language, and magazine-inspired layouts.

## 🎨 Design Philosophy

This portfolio is not a traditional developer website. It's an interactive graphic design magazine that tells the story of a developer exploring AI, machine learning, and software development through:

- **Typography-first design** inspired by Swiss graphic design
- **Editorial brutalism** with bold, oversized headings
- **Retro graphic posters** with paper textures and printed aesthetics
- **Limited colour palette:** Red (#C90808), Paper White (#F4F3EE), Near Black (#171717)
- **Intentional asymmetry** and unconventional layouts

## 🚀 Tech Stack

- **React 18** — Modern UI library
- **TypeScript** — Type-safe development
- **Vite** — Fast build tool and dev server
- **Framer Motion** — Smooth animations
- **CSS** — Custom design system (no component libraries)

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
portfolio/
├── src/
│   ├── components/        # React components
│   │   ├── HeroSection/
│   │   ├── GraphGrid/
│   │   ├── PaperTexture/
│   │   └── ScrollProgress/
│   ├── data/             # Content data (JSON)
│   │   ├── content.json
│   │   ├── projects.json
│   │   └── experiences.json
│   ├── hooks/            # Custom React hooks
│   ├── styles/           # CSS files
│   │   ├── variables.css
│   │   ├── reset.css
│   │   ├── typography.css
│   │   └── main.css
│   ├── types/            # TypeScript types
│   ├── utils/            # Utility functions
│   └── App.tsx
├── public/
│   └── images/           # Image assets
└── package.json
```

## 🎯 Current Progress

### ✅ Phase 0: Foundation (Complete)
- [x] Project setup with Vite + React + TypeScript
- [x] Design system (colours, typography, spacing)
- [x] Shared components (GraphGrid, PaperTexture, ScrollProgress)
- [x] Custom hooks (useScrollPosition)
- [x] Animation variants library
- [x] Data structure and types

### ✅ Phase 1: Chapter 01 — Hero Section (Complete)
- [x] Full-screen hero with oversized typography
- [x] "welcome to my portfolio." in three lines
- [x] Graph paper background grid (CSS-generated)
- [x] Paper texture overlay
- [x] Editorial annotations (name, title, location, etc.)
- [x] Decorative stroke element
- [x] Staggered text reveal animation
- [x] Scroll indicator
- [x] Fully responsive

### 🚧 Coming Next: Chapter 02 — About & Projects
- [ ] About section with portrait and introduction
- [ ] Educational timeline
- [ ] Skills presentation (marquee or typography composition)
- [ ] 6 project showcases with expandable details
- [ ] Alternating layouts (image left/right)

### 📋 Planned: Chapter 03 — Beyond Academics
- [ ] Scrapbook-style experience cards
- [ ] 3 extracurricular experiences
- [ ] Achievement highlight (3rd place Brahma Code)
- [ ] Personal touch section

### 📋 Planned: Outro & Contact
- [ ] Full-screen red background closing
- [ ] "to be continued." typography
- [ ] LinkedIn and GitHub links
- [ ] Editorial footer

## 📝 Updating Content

All content is stored in editable JSON files:

### Personal Information
Edit `src/data/content.json`:
```json
{
  "personal": {
    "name": "Dhruvi Lolariya",
    "title": "MCA Student / Developer",
    "location": "Ahmedabad, India",
    ...
  }
}
```

### Projects
Edit `src/data/projects.json`:
```json
{
  "projects": [
    {
      "id": "newslens-ai",
      "title": "NewsLens AI",
      "category": "Artificial Intelligence / NLP / OCR",
      "technologies": ["Python", "OCR", "NLP"],
      "github": "https://github.com/...",
      ...
    }
  ]
}
```

### Experiences
Edit `src/data/experiences.json`:
```json
{
  "experiences": [
    {
      "id": "cybershadez",
      "title": "Cybershadez",
      "label": "Technical Presentation / IoT",
      ...
    }
  ]
}
```

## 🎨 Design System

### Colours
```css
--primary-red: #C90808;
--paper-white: #F4F3EE;
--near-black: #171717;
--graph-grey: #C4C4BF;
```

### Typography
- **Display:** Space Grotesk (headings, oversized text)
- **Body:** Inter (readable content)
- **Mono:** IBM Plex Mono (labels, technical text)

### Responsive Breakpoints
- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px
- **Large Desktop:** > 1536px

## 🖼️ Adding Images

Place images in the appropriate directories:

```
public/images/
├── projects/              # Project screenshots
│   ├── newslens-placeholder.jpg
│   ├── voxhire-placeholder.jpg
│   └── ...
└── experiences/           # Experience photos
    ├── cybershadez-event.jpg
    ├── hackout-team.jpg
    └── ...
```

Update the image paths in the JSON data files.

## ♿ Accessibility

- Semantic HTML structure
- Keyboard navigation support
- ARIA labels where appropriate
- Sufficient colour contrast (WCAG AA)
- Reduced motion support (`prefers-reduced-motion`)
- Focus indicators visible

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

## 📄 License

Personal portfolio website © 2026 Dhruvi Lolariya

## 🔗 Links

- **LinkedIn:** [dhruvilolariya](https://www.linkedin.com/in/dhruvilolariya/)
- **GitHub:** [dhruvi159](https://github.com/dhruvi159)

---

**Status:** Phase 1 Complete — Hero Section Live  
**Next:** Building Chapter 02 (About & Projects)  
**Design:** Swiss Editorial × Retro Brutalism  
**Built with intention. Developed with curiosity.**
