# Component Architecture Guide

Visual reference for the EVOLVE dashboard component structure.

## Component Tree

```
IndexPage.tsx (Root)
│
├─ Navigation Bar
│  ├─ Logo (EVOLVE)
│  ├─ Nav Links (Shop, Garage, About)
│  └─ Contact Button
│
├─ Bento Grid Container
│  │
│  ├─ HeroTile.tsx (4×2)
│  │  ├─ Video Background
│  │  ├─ Gradient Overlay
│  │  ├─ Headline Text
│  │  ├─ Subtitle Text
│  │  └─ Neumorphic Button
│  │     └─ Arrow Icon
│  │
│  ├─ VehicleSelectorCard.tsx (2×2)
│  │  ├─ Header
│  │  │  ├─ Car Icon
│  │  │  └─ Title
│  │  ├─ Make Select
│  │  │  └─ SelectTrigger + SelectContent
│  │  ├─ Model Select
│  │  │  └─ SelectTrigger + SelectContent
│  │  ├─ Engine Select
│  │  │  └─ SelectTrigger + SelectContent
│  │  └─ Submit Button (conditional)
│  │
│  ├─ ProductHighlightCard.tsx (1×2)
│  │  ├─ Image Container
│  │  │  ├─ Product Image
│  │  │  ├─ Gradient Overlay
│  │  │  └─ NEW Badge
│  │  └─ Content Container
│  │     ├─ Title
│  │     ├─ Description
│  │     └─ View Details Button
│  │        └─ Arrow Icon
│  │
│  ├─ DealerFinderCard.tsx (1×1)
│  │  ├─ Map Background
│  │  ├─ Gradient Overlay
│  │  ├─ Badge (Find Dealer)
│  │  │  └─ MapPin Icon
│  │  ├─ Title
│  │  ├─ Subtitle
│  │  └─ Locate Button
│  │     └─ MapPin Icon
│  │
│  └─ SocialProofCard.tsx (1×1)
│     ├─ Users Icon
│     ├─ Star Rating (5 stars)
│     ├─ Stat Number (10,000+)
│     ├─ Stat Description
│     ├─ Divider
│     └─ Satisfaction Metric
│
├─ Features Section
│  ├─ Performance Card
│  │  ├─ Number Badge (1)
│  │  ├─ Title
│  │  └─ Description
│  ├─ Quality Card
│  │  ├─ Number Badge (2)
│  │  ├─ Title
│  │  └─ Description
│  └─ Support Card
│     ├─ Number Badge (3)
│     ├─ Title
│     └─ Description
│
└─ Footer
   ├─ Brand Column
   │  ├─ Logo
   │  └─ Description
   ├─ Products Column
   │  └─ Links (×4)
   ├─ Support Column
   │  └─ Links (×4)
   ├─ Company Column
   │  └─ Links (×4)
   └─ Copyright
```

## Component Props

### HeroTile
```typescript
// No props - self-contained
```

### VehicleSelectorCard
```typescript
// State managed internally
const [make, setMake] = useState<string>('');
const [model, setModel] = useState<string>('');
const [engine, setEngine] = useState<string>('');
```

### ProductHighlightCard
```typescript
// No props - static content
// Can be extended to accept:
interface ProductHighlightCardProps {
  image: string;
  title: string;
  description: string;
  badge?: string;
  link?: string;
}
```

### DealerFinderCard
```typescript
// No props - static content
// Can be extended to accept:
interface DealerFinderCardProps {
  mapImage: string;
  locationCount: number;
  onLocateClick?: () => void;
}
```

### SocialProofCard
```typescript
// No props - static content
// Can be extended to accept:
interface SocialProofCardProps {
  userCount: number;
  rating: number;
  satisfactionRate: number;
}
```

## Styling Patterns

### Glassmorphism Base
```typescript
className="
  bg-white/5
  backdrop-blur-lg
  border border-white/10
"
```

### Hover Effect Pattern
```typescript
// Framer Motion
whileHover={{ scale: 1.02 }}
transition={{ duration: 0.3, ease: "easeOut" }}

// CSS
className="hover:border-neon-red/50 transition-all duration-300"
```

### Neumorphic Button
```typescript
style={{
  background: 'linear-gradient(145deg, #1a1a1a, #0d0d0d)',
  boxShadow: '8px 8px 16px #050505, -8px -8px 16px #0f0f0f',
}}
whileHover={{
  boxShadow: '12px 12px 24px #050505, -12px -12px 24px #0f0f0f, 0 0 30px rgba(239, 68, 68, 0.3)',
}}
whileTap={{
  boxShadow: 'inset 4px 4px 8px #050505, inset -4px -4px 8px #0f0f0f',
}}
```

### Grid Span Classes
```typescript
// Hero Tile
className="col-span-1 md:col-span-4 row-span-2"

// Vehicle Selector
className="col-span-1 md:col-span-2 row-span-2"

// Product Highlight
className="col-span-1 row-span-2"

// Dealer Finder
className="col-span-1 row-span-1"

// Social Proof
className="col-span-1 row-span-1"
```

## Animation Sequences

### Page Load
```typescript
// 1. Navigation (0s delay)
initial={{ y: -100 }}
animate={{ y: 0 }}
transition={{ duration: 0.5 }}

// 2. Hero & Cards (0s delay, on viewport enter)
whileInView animations automatically trigger

// 3. Features Section (0.5s delay)
initial={{ opacity: 0, y: 50 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: 0.5 }}

// 4. Footer (1s delay)
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ delay: 1 }}
```

### Star Rating Sequence
```typescript
{[...Array(5)].map((_, i) => (
  <motion.div
    key={i}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: i * 0.1 }} // Stagger 100ms
  >
    <Star className="fill-neon-red text-neon-red" />
  </motion.div>
))}
```

### Button Interactions
```typescript
// Enter Garage Button
whileHover={{
  boxShadow: enhanced glow
}}
whileTap={{
  boxShadow: inset shadows (pressed)
}}

// View Details Button
whileHover={{ x: 5 }} // Slide 5px right

// Arrow Icons
className="group-hover/btn:translate-x-1 transition-transform"
```

## Responsive Breakpoints

### Mobile (< 768px)
```css
- Single column grid
- Smaller text sizes (text-5xl)
- Reduced padding (p-6)
- Stacked navigation (if implemented)
```

### Desktop (≥ 768px)
```css
- 4-column grid
- Larger text sizes (text-7xl → text-8xl)
- Increased padding (p-8 → p-12)
- Horizontal navigation
```

## State Management

### Vehicle Selector
```typescript
// Dependencies between dropdowns
useEffect(() => {
  // When make changes, reset model and engine
  setModel('');
  setEngine('');
}, [make]);

useEffect(() => {
  // When model changes, reset engine
  setEngine('');
}, [model]);
```

### Form Validation
```typescript
// Show button only when complete
{make && model && engine && (
  <motion.button>Find Compatible Parts</motion.button>
)}

// Disable dependent fields
<Select disabled={!make}>...</Select>
<Select disabled={!model}>...</Select>
```

## Extending Components

### Adding Real Data to Vehicle Selector

```typescript
// 1. Create API hook
const useVehicleData = () => {
  const [makes, setMakes] = useState([]);

  useEffect(() => {
    fetch('/api/makes')
      .then(res => res.json())
      .then(setMakes);
  }, []);

  return { makes };
};

// 2. Use in component
const { makes } = useVehicleData();

// 3. Map to Select
<SelectContent>
  {makes.map((make) => (
    <SelectItem key={make.id} value={make.id}>
      {make.name}
    </SelectItem>
  ))}
</SelectContent>
```

### Making Product Highlight Dynamic

```typescript
// 1. Define interface
interface Product {
  id: string;
  name: string;
  image: string;
  description: string;
  badge?: string;
}

// 2. Accept as prop
interface ProductHighlightCardProps {
  product: Product;
}

// 3. Use in component
export default function ProductHighlightCard({ product }: ProductHighlightCardProps) {
  return (
    <motion.div>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
    </motion.div>
  );
}
```

## Utilities

### cn() Function
```typescript
// Location: src/lib/utils.ts
// Usage: Merge Tailwind classes
cn("base-classes", conditionalClass && "conditional-classes")
```

### Select Component
```typescript
// Location: src/components/ui/select.tsx
// Based on: Radix UI
// Styled with: Glassmorphism theme

<Select value={value} onValueChange={setValue}>
  <SelectTrigger>
    <SelectValue placeholder="Choose..." />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
  </SelectContent>
</Select>
```

## File Size Reference

| File | Lines | Purpose |
|------|-------|---------|
| HeroTile.tsx | 65 | Main hero section |
| VehicleSelectorCard.tsx | 98 | Vehicle form |
| ProductHighlightCard.tsx | 49 | Product showcase |
| DealerFinderCard.tsx | 54 | Dealer locator |
| SocialProofCard.tsx | 47 | Social proof stats |
| IndexPage.tsx | 165 | Page layout |
| select.tsx | 135 | Select component |

## Quick Modifications

### Change Hero Text
[HeroTile.tsx:32](src/components/bento/HeroTile.tsx#L32)
```typescript
<h1>EVOLVE YOUR DRIVE</h1> // ← Edit here
```

### Change Accent Color
[tailwind.config.js:10](tailwind.config.js#L10)
```javascript
'neon-red': '#ef4444', // ← Change hex value
```

### Add More Vehicles
[VehicleSelectorCard.tsx:12-14](src/components/bento/VehicleSelectorCard.tsx#L12-L14)
```typescript
const makes = ['BMW', 'Mercedes-Benz', ...]; // ← Add more
```

### Adjust Animation Speed
Any component with Framer Motion:
```typescript
transition={{ duration: 0.3 }} // ← Change value
```

---

**Component Count**: 5 main cards + 1 page layout
**Total Lines**: ~613 (excluding utilities)
**Animation Count**: 15+ unique animations
**Responsive**: Mobile-first approach
