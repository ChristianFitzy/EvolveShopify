# Quick Start Guide - EVOLVE Dashboard

Get the luxury automotive dashboard running in 3 steps.

## Prerequisites

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)

## Installation

```bash
# Navigate to storefront directory
cd apps/storefront

# Install dependencies
pnpm install
```

## Development

```bash
# Start development server
pnpm dev
```

The app will open at **http://localhost:5173**

## What You'll See

### 🏎️ Hero Section
- Large "EVOLVE YOUR DRIVE" headline
- Video background with overlay
- Neumorphic "Enter Garage" button

### 🚗 Vehicle Selector
- Make dropdown (BMW, Mercedes-Benz, Audi, etc.)
- Model dropdown (M3, M4, M5, etc.)
- Engine dropdown (3.0L I6 Turbo, etc.)
- "Find Compatible Parts" button (appears when all selected)

### 🔧 Product Highlight
- Titanium Exhaust showcase
- Product image with zoom effect
- "View Details" arrow button

### 📍 Dealer Finder
- Mini-map display
- "150+ locations nationwide"
- "Locate" button

### ⭐ Social Proof
- 5-star rating animation
- "10,000+ trusted enthusiasts"
- 99.2% satisfaction metric

## Interactions to Try

1. **Hover over any card** → See scale-up and border glow effects
2. **Select a vehicle** → Choose make, then model, then engine
3. **Click the hero button** → See neumorphic press effect
4. **Scroll down** → View additional features section and footer
5. **Resize browser** → Test responsive grid (4 cols → 1 col)

## Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  carbon: '#0a0a0a',      // Background
  'neon-red': '#ef4444',  // Accent color
}
```

### Adjust Animations
Edit component files in `src/components/bento/`:
```typescript
whileHover={{ scale: 1.02 }} // Change scale amount
transition={{ duration: 0.3 }} // Change speed
```

### Modify Grid Layout
Edit `src/pages/IndexPage.tsx`:
```typescript
className="grid grid-cols-1 md:grid-cols-4 gap-6"
//                            ^ Change column count
//                                            ^ Change gap
```

## Project Structure

```
apps/storefront/
├── src/
│   ├── components/bento/  ← Card components
│   ├── pages/             ← Main IndexPage
│   ├── lib/               ← Utilities
│   └── main.tsx           ← Entry point
├── index.html             ← HTML template
└── tailwind.config.js     ← Design tokens
```

## Building for Production

```bash
# Create production build
pnpm build

# Output: dist/
# Preview build
pnpm preview
```

## Common Issues

### Port already in use
```bash
# Change port in package.json
"dev": "vite --port 3000"
```

### TypeScript errors
```bash
# Rebuild shared packages
cd ../../
pnpm build --filter @evolveshopify/shared
```

### Styling not working
```bash
# Clear Tailwind cache
rm -rf node_modules/.cache
pnpm dev
```

## File Reference

| Component | File Path | Grid Size |
|-----------|-----------|-----------|
| Hero | `src/components/bento/HeroTile.tsx` | 4×2 |
| Vehicle Selector | `src/components/bento/VehicleSelectorCard.tsx` | 2×2 |
| Product Highlight | `src/components/bento/ProductHighlightCard.tsx` | 1×2 |
| Dealer Finder | `src/components/bento/DealerFinderCard.tsx` | 1×1 |
| Social Proof | `src/components/bento/SocialProofCard.tsx` | 1×1 |

## Key Features

✅ Responsive Bento Grid (4 cols desktop → 1 col mobile)
✅ Glassmorphism cards with backdrop blur
✅ Framer Motion animations
✅ shadcn/ui Select components
✅ Neumorphic button styling
✅ Neon red accent colors
✅ Rajdhani + Inter fonts

## Need Help?

- 📖 [Full Documentation](README.md)
- 📋 [Implementation Summary](IMPLEMENTATION_SUMMARY.md)
- 🎨 [Design Tokens](tailwind.config.js)

---

**Ready in**: ~2 minutes
**First build**: ~12 seconds
**Dev server**: Instant HMR

Enjoy building! 🚀