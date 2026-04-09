# GitHub Copilot Instructions for Tadiwa Mandaza Portfolio

## Project Overview
This is a premium personal portfolio for Tadiwa Mandaza built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. The design follows a "Modern Coquette" aesthetic with glassmorphism effects and pink bow motifs.

## Technology Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom color palette
- **Animations**: Framer Motion
- **Icons**: Lucide React + Custom SVG components
- **UI**: shadcn/ui patterns with custom components

## Design System
### Color Palette
- Soft Blush Pink: `#FFD1DC`
- Cream White: `#FFFDD0`
- Deep Rose Gold: `#B76E79`
- Soft Pink Accents: `#FFE4E9`
- Muted Rose: `#D4A5a5`

### Key Features
- Glassmorphism effects (`.glass`, `.glass-sm`, `.glass-lg`)
- Pink bow motifs as decorative elements
- Animated floating ribbon backgrounds
- Smooth fade-in-up transitions
- Mesh gradient backgrounds
- Custom ribbon icon component with variants: `simple`, `bow`, `scroll`

## Project Structure
```
src/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with global providers
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/
│   ├── effects/
│   │   └── FloatingRibbons.tsx
│   ├── sections/
│   │   ├── Hero.tsx         # Glassmorphic hero section
│   │   └── AboutMe.tsx      # About section
│   └── ui/
│       ├── Button.tsx       # Reusable button component
│       └── RibbonIcon.tsx   # Custom SVG ribbon icons
└── lib/
    └── cn.ts                # Class name utility (clsx + tailwind-merge)
```

## Development Guidelines

### Component Conventions
1. All client components use `'use client'` directive
2. Use Framer Motion for animations with appropriate variants
3. Implement scroll-triggered animations using `whileInView`
4. Use custom `cn()` utility for class merging
5. Follow responsive design with Tailwind breakpoints

### Styling Patterns
- Use `.glass` utilities for glassmorphism
- Apply `.glow-pink` or `.glow-rose` for shadow effects
- Use `.text-gradient` for gradient text
- All custom colors are in Tailwind config

### Animation Best Practices
- Fade-in-up: 0.6s ease-out
- Float effects: 6s ease-in-out infinite  
- Bow-tie: 2s ease-in-out infinite
- Ribbon-wave: 3s ease-in-out infinite

## Pages Implemented
✅ **Hero Section** - Glassmorphic portrait frame with bow-tie animation
✅ **About Me Section** - Minimalist layout with rose-gold typography

## Pages To Implement
- [ ] Projects Gallery - Masonry grid with hover-lift effects
- [ ] Skills Ribbon - Marquee-style horizontal scroll
- [ ] Contact Portal - Glass-pane form with animations

## Running the Project
```bash
npm run dev      # Start development server on http://localhost:3000
npm run build    # Production build
npm start        # Run production server
npm run type-check  # TypeScript validation
npm run lint     # ESLint validation
```

## Common Tasks

### Adding New Sections
1. Create component in `src/components/sections/`
2. Use motion components from Framer Motion
3. Implement scroll-triggered animations with `whileInView`
4. Import and add to main `page.tsx`

### Creating New Components
1. Follow existing UI component patterns
2. Use `cn()` utility for class composition
3. Add 'use client' directive for interactive components
4. Export from component barrel file

### Updating Colors
1. Edit `tailwind.config.ts` colors section
2. Use Tailwind class names throughout components
3. No need to hardcode hex values

## Tips for Copilot
- Reference the color palette when suggesting colors
- Maintain the glassmorphism aesthetic consistently
- Use Framer Motion for all animations
- Consider mobile responsiveness (bow accents scale down on small screens)
- Follow the existing component patterns for consistency
- Always use TypeScript strict mode
- Keep animations subtle and professional

## Performance Considerations
- Use Framer Motion's `viewport` prop for scroll-triggered animations
- Lazy-load components where possible
- Optimize images with Next.js Image component
- Keep animations GPU-accelerated (use `transform` and `opacity`)
- Monitor bundle size with animations

## Deployment
- Ready for Vercel, Netlify, or AWS Amplify
- No environment variables required for current setup
- Static site export possible with minor adjustments
