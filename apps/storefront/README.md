# EVOLVE - Luxury Automotive Storefront

A premium responsive dashboard built with React, Tailwind CSS, Framer Motion, and Lucide React Icons featuring a sophisticated Bento Grid layout.

## Features

### Visual Design
- **Background**: Deep Carbon (#0a0a0a)
- **Cards**: Glassmorphism effect with backdrop blur
- **Accent**: Neon Red (#ef4444) for interactive elements
- **Typography**:
  - Headers: 'Rajdhani' font
  - Body: 'Inter' font

### Bento Grid Components

1. **Hero Tile** (4 cols × 2 rows)
   - Video background container
   - "EVOLVE YOUR DRIVE" headline
   - Neumorphic "Enter Garage" button
   - Full-width hero section

2. **Vehicle Selector** (2 cols × 2 rows)
   - Three dropdown inputs (Make, Model, Engine)
   - shadcn/ui Select components
   - Functional vehicle selection
   - Glassmorphic styling

3. **Product Highlight** (1 col × 2 rows)
   - Vertical card layout
   - Exhaust system showcase
   - "View Details" arrow button
   - Hover scale effects

4. **Dealer Finder** (1 col × 1 row)
   - Mini-map static image
   - "Locate" pin icon button
   - 150+ locations display

5. **Social Proof** (1 col × 1 row)
   - "Trusted by 10,000+ Enthusiasts"
   - 5-star rating animation
   - 99.2% satisfaction metric

### Interactions
- Subtle scale-up effect on hover (`hover:scale-[1.02]`)
- Border glow animations on hover
- Smooth Framer Motion transitions
- Responsive grid (4 cols desktop, 1 col mobile)

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **Lucide React** - Icon system
- **Radix UI** - Accessible component primitives
- **Vite** - Build tool

## Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Project Structure

```
apps/storefront/
├── src/
│   ├── components/
│   │   ├── bento/
│   │   │   ├── HeroTile.tsx
│   │   │   ├── VehicleSelectorCard.tsx
│   │   │   ├── ProductHighlightCard.tsx
│   │   │   ├── DealerFinderCard.tsx
│   │   │   └── SocialProofCard.tsx
│   │   └── ui/
│   │       └── select.tsx
│   ├── lib/
│   │   └── utils.ts
│   ├── pages/
│   │   └── IndexPage.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── tailwind.config.js
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Design Tokens

### Colors
```javascript
carbon: '#0a0a0a'
neon-red: '#ef4444'
border: 'rgba(255, 255, 255, 0.1)'
```

### Glassmorphism Effect
```css
bg-white/5
backdrop-blur-lg
border-white/10
```

### Shadows
```css
shadow-glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
shadow-glow-red: '0 0 20px rgba(239, 68, 68, 0.5)'
```

## Customization

### Changing Colors
Edit [tailwind.config.js](tailwind.config.js):
```javascript
colors: {
  carbon: '#0a0a0a',
  'neon-red': '#ef4444',
}
```

### Adjusting Animations
Modify Framer Motion props in components:
```typescript
whileHover={{ scale: 1.02 }}
transition={{ duration: 0.3, ease: "easeOut" }}
```

### Grid Layout
Adjust grid in [IndexPage.tsx](src/pages/IndexPage.tsx):
```typescript
className="grid grid-cols-1 md:grid-cols-4 gap-6"
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lazy loading for images
- Optimized Framer Motion animations
- Tailwind CSS JIT compilation
- Production bundle size optimization

## License

MIT