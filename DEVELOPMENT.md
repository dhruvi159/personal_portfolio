# Development Guide

## 🚀 Quick Start

```bash
# Start development server
npm run dev

# Server will run at http://localhost:5173/
```

## 📁 Project Architecture

### Component Structure
Every component follows this pattern:
```
ComponentName/
├── ComponentName.tsx     # Component logic
├── ComponentName.css     # Component styles
└── index.ts             # Export barrel
```

### Naming Conventions
- **Components:** PascalCase (e.g., `HeroSection`, `GraphGrid`)
- **Utilities:** camelCase (e.g., `useScrollPosition`, `animations`)
- **CSS Classes:** kebab-case with BEM (e.g., `hero-section__heading`)
- **Data Files:** camelCase.json (e.g., `content.json`, `projects.json`)

## 🎨 Design System Usage

### Colours
```css
/* Use CSS variables */
color: var(--primary-red);
background: var(--paper-white);
border-color: var(--near-black);
```

### Typography
```jsx
/* Use utility classes */
<h1 className="text-hero text-red">Large heading</h1>
<h2 className="text-display-2">Section heading</h2>
<p className="text-body">Body text</p>
<span className="text-label">Small label</span>
```

### Spacing
```css
/* Use spacing variables */
margin-top: var(--space-lg);
padding-inline: var(--section-padding-inline);

/* Or utility classes */
<div className="mt-lg pb-xl">
```

## ✨ Animation Guidelines

### Using Framer Motion Variants
```tsx
import { motion } from 'framer-motion';
import { fadeUp, viewportConfig } from '@/utils/animations';

<motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={viewportConfig}
>
  Content appears on scroll
</motion.div>
```

### Available Variants
- `fadeUp` - Fade in from below
- `fadeIn` - Simple fade
- `staggerContainer` - Parent for staggered children
- `staggerItem` - Child that staggers
- `revealMask` - Horizontal mask reveal
- `scaleIn` - Scale and fade
- `slideInLeft` / `slideInRight` - Slide from sides
- `heroTextContainer` / `heroTextLine` - For hero text

### Custom Easings
```tsx
import { easings } from '@/utils/animations';

transition: {
  duration: 0.6,
  ease: easings.outExpo  // or inExpo, inOutCubic, outBack
}
```

## 🎯 Adding New Content

### Adding a New Project
1. Open `src/data/projects.json`
2. Add new project object to the `projects` array:
```json
{
  "id": "my-project",
  "number": "07",
  "title": "My New Project",
  "category": "Category / Subcategory",
  "description": "Brief description",
  "technologies": ["Tech1", "Tech2"],
  "github": "https://github.com/username/repo",
  "image": "/images/projects/my-project.jpg",
  "details": {
    "problem": "What problem does it solve?",
    "approach": "How did you approach it?",
    "implementation": "How is it implemented?"
  }
}
```
3. Add project image to `public/images/projects/`

### Adding a New Experience
1. Open `src/data/experiences.json`
2. Add new experience:
```json
{
  "id": "my-event",
  "title": "Event Name",
  "label": "Category / Type",
  "description": "Description of the experience",
  "images": ["/images/experiences/my-event.jpg"],
  "type": "presentation",  // or "collaboration", "achievement"
  "achievement": null      // or "1st Place", "Winner", etc.
}
```
3. Add images to `public/images/experiences/`

### Updating Personal Information
Edit `src/data/content.json`:
```json
{
  "personal": {
    "name": "Your Name",
    "title": "Your Title",
    "location": "Your Location",
    ...
  }
}
```

## 🛠️ Common Tasks

### Adding a New Component

1. Create component directory:
```bash
src/components/MyComponent/
```

2. Create component file:
```tsx
// MyComponent.tsx
import React from 'react';
import './MyComponent.css';

interface MyComponentProps {
  // Define props
}

const MyComponent: React.FC<MyComponentProps> = (props) => {
  return (
    <div className="my-component">
      {/* Component content */}
    </div>
  );
};

export default MyComponent;
```

3. Create styles:
```css
/* MyComponent.css */
.my-component {
  /* Component styles */
}
```

4. Create index:
```ts
// index.ts
export { default } from './MyComponent';
```

5. Import and use:
```tsx
import MyComponent from '@/components/MyComponent';
```

### Adding a New Hook

Create in `src/hooks/`:
```tsx
// useMyHook.ts
import { useState, useEffect } from 'react';

const useMyHook = () => {
  // Hook logic
  return value;
};

export default useMyHook;
```

### Adding Global Styles

Add to `src/styles/main.css` or create a new CSS file and import it:
```css
@import './my-styles.css';
```

## 🎨 Styling Best Practices

### CSS Architecture
1. Use CSS variables for themeable values
2. Component-scoped styles in separate CSS files
3. Use BEM naming for clarity
4. Utility classes for spacing/layout only

### Example Component CSS
```css
.project-card {
  /* Block styles */
}

.project-card__header {
  /* Element styles */
}

.project-card__header--featured {
  /* Modifier styles */
}

.project-card:hover {
  /* State styles */
}
```

### Responsive Design
```css
/* Mobile first */
.component {
  /* Base mobile styles */
}

@media (min-width: 768px) {
  .component {
    /* Tablet styles */
  }
}

@media (min-width: 1024px) {
  .component {
    /* Desktop styles */
  }
}
```

## 🐛 Debugging

### Check Dev Server Output
```bash
# In terminal where dev server is running
# Look for compilation errors or warnings
```

### React DevTools
Install React DevTools browser extension for component inspection

### Framer Motion DevTools
```tsx
// Add to App.tsx for animation debugging
import { MotionConfig } from 'framer-motion';

<MotionConfig reducedMotion="user">
  <App />
</MotionConfig>
```

### Common Issues

**Fonts not loading:**
- Check Google Fonts import in `typography.css`
- Verify font-family CSS variable usage

**Animations not working:**
- Check `prefers-reduced-motion` setting
- Verify Framer Motion variants are properly defined
- Check viewport configuration

**Styles not applying:**
- Verify CSS import order in `main.css`
- Check CSS variable names
- Inspect with browser DevTools

**TypeScript errors:**
- Run `npm run build` to see all type errors
- Check type definitions in `src/types/`
- Verify JSON data matches TypeScript interfaces

## 🧪 Testing Checklist

Before committing changes:

- [ ] Component renders without errors
- [ ] Responsive on mobile, tablet, desktop
- [ ] Animations are smooth (60fps)
- [ ] Respects reduced-motion preference
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] No console errors or warnings
- [ ] TypeScript compiles without errors
- [ ] Images load correctly or have fallbacks

## 📦 Building for Production

```bash
# Build
npm run build

# Preview build locally
npm run preview

# Check build output
# - Bundle size
# - Asset optimization
# - No build errors
```

## 🚀 Deployment

### Vercel
```bash
vercel
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

## 📚 Resources

### Design References
- Swiss graphic design principles
- Editorial brutalism examples
- Typography-first layouts
- Magazine editorial design

### Technical References
- [React Documentation](https://react.dev)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)

---

**Happy coding! Build with intention. 🚀**
