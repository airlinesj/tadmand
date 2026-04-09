# Tadiwa Mandaza - Premium Personal Portfolio

A sophisticated, high-performance personal portfolio for **Tadiwa Mandaza** featuring a "Modern Coquette" aesthetic with glassmorphism effects and premium UI/UX design.

## 🎨 Design Aesthetic

**Modern Coquette** - A fusion of clean, minimalist "clean girl" aesthetics with elegant "coquette" design elements.

### Color Palette
- **Soft Blush Pink**: `#FFD1DC`
- **Cream White**: `#FFFDD0`
- **Deep Rose Gold**: `#B76E79`
- **Soft Pink Accents**: `#FFE4E9`
- **Muted Rose**: `#D4A5a5`

### Visual Elements
- Glassmorphism effects with frosted glass panels
- Pink bow motifs as decorative dividers and icons
- Animated floating ribbons in the background
- Smooth fade-in-up transitions with Framer Motion
- Mesh gradient backgrounds

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom configurations
- **Animations**: Framer Motion
- **UI Components**: Custom components with shadcn/ui patterns
- **Icons**: Lucide React with custom SVG vectors
- **Class Management**: tailwind-merge for clean utility merging

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm build

# Start production server
npm start

# Type checking
npm run type-check

# Linting
npm run lint
```

The application will be available at `http://localhost:3000`.

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout with global providers
│   ├── page.tsx             # Home page with all sections
│   └── globals.css          # Global styles and utilities
├── components/
│   ├── effects/
│   │   └── FloatingRibbons.tsx      # Animated background effects
│   ├── sections/
│   │   ├── Hero.tsx                 # Glassmorphic hero section
│   │   ├── AboutMe.tsx              # About section with highlights
│   │   ├── ProjectsGallery.tsx      # Masonry grid projects
│   │   ├── SkillsRibbon.tsx         # Marquee skills scroll
│   │   └── ContactPortal.tsx        # Contact form portal
│   └── ui/
│       ├── Button.tsx               # Reusable button component
│       └── RibbonIcon.tsx           # Custom SVG ribbon icon variants
└── lib/
    └── cn.ts                        # Utility function for class merging
```

## 🎯 Key Features Implemented

### ✅ Phase 1: Core Pages (Complete)

1. **Glassmorphic Hero Section**
   - Central portrait frame with glassmorphism
   - Bow-tie border animation
   - Smooth fade-in for hero name
   - CTA buttons with hover effects
   - Scroll indicator

2. **About Me Section**
   - Scroll-triggered animations
   - Minimalist layout with rose-gold typography
   - Highlight cards with interactive effects
   - Inspirational quote section
   - Decorative dividers with animated ribbons

### ✅ Phase 2: Complete

3. **Projects Gallery**
   - Masonry grid layout (3 columns on desktop)
   - Hover-lift effects with smooth transitions
   - Decorative ribbon icons in card corners
   - Tag system and project descriptions
   - View Details action with smooth reveal animation

4. **Skills Ribbon**
   - Marquee-style infinite horizontal scroll
   - 15+ skills displayed with hover effects
   - Skill categories grid (Design, Development, Strategy)
   - Seamless loop animation

5. **Contact Portal**
   - Glass-pane contact form
   - Name, email, and message fields
   - Bow animation on submit button
   - Success confirmation message
   - Contact information display
   - Social links integration points

### 🔄 Phase 3: Optional Enhancements

- **Mobile Optimization**: Further refinement of ribbon watermarks on small screens
- **Testimonials Section**: Client feedback carousel
- **Blog/Articles**: Dynamic content integration
- **Analytics**: Tracking with Vercel Analytics or similar

## 🎨 Component Overview

### RibbonIcon Component
Custom SVG-based ribbon icon with three variants:
- `simple`: Basic ribbon shape
- `bow`: Decorative bow-tie
- `scroll`: Elegant scroll ribbon

### FloatingRibbons Effect
Animated background with:
- Mesh gradient with multiple color layers
- Floating ribbon elements with wave animations
- Decorative blobs with scale animations
- Fixed positioning for parallax effect

### Glass UI Components
Reusable glassmorphism classes:
- `.glass` - Default glass panel
- `.glass-sm` - Compact glass effect
- `.glass-lg` - Large glass panel
- `.glow-pink` - Pink glow shadow
- `.glow-rose` - Rose gold glow shadow

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Mobile** (default): Optimized for small screens with scaled-down bows
- **Tablet** (`md`): Medium screen optimizations
- **Desktop** (`lg`+): Full premium experience

On mobile, bow accents scale down or convert to subtle background watermarks to maintain a clean UI.

## 🎬 Animation Details

### Framer Motion Animations
- **Fade-in-up**: 0.6s ease-out on all major sections
- **Float**: 6s ease-in-out infinite for floating elements
- **Bow-tie**: 2s ease-in-out infinite rotation
- **Ribbon-wave**: 3s ease-in-out infinite translation
- **Scroll indicators**: 2s ease-in-out infinite vertical movement

### Scroll-triggered Animations
Using `whileInView` for animations that trigger when sections appear in viewport.

## 🔧 Configuration Files

- **tailwind.config.ts** - Custom colors, animations, and utilities
- **next.config.js** - Next.js optimizations and image settings
- **tsconfig.json** - TypeScript compiler options with path aliases
- **postcss.config.js** - Tailwind CSS and autoprefixer setup
- **.eslintrc.json** - ESLint configuration for code quality

## 📝 Browser Support

- Modern browsers with ES2020+ support
- Chrome/Edge 90+, Firefox 88+, Safari 14+
- Requires JavaScript enabled for animations

## 🚀 Deployment

### Netlify Deployment (Recommended)

**Quick Setup:**
1. Connect your GitHub repository to [Netlify](https://netlify.com)
2. Create a `netlify.toml` file at the root:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```
3. Deploy with environment variables if needed (optional)

**Build Settings:**
- Node version: 18.x or higher
- Build command: `npm run build`
- Publish directory: `.next`
- No additional environment variables required for current setup

### Alternative Deployment Options

**Vercel** (Native Next.js support)
```bash
npm install -g vercel
vercel
```

**AWS Amplify, Azure, or other Node.js hosting**
- Standard Node.js deployment with npm build command
- Ensure Node 18+ is available
- Set `npm run build` as build command

## 📄 License

© 2024 Tadiwa Mandaza. All rights reserved.

---

**Next Steps (Optional):**
1. ✅ Add portrait image to Hero section
2. ✅ Implement Projects Gallery section
3. Integrate contact form backend (Formspree, SendGrid, etc.)
4. ✅ Add Skills Ribbon section
5. ✅ Create Contact Portal
6. Add testimonials or case studies
7. Set up analytics and SEO optimization

