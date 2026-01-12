# EvolveShopify Design System

## Brand Identity

### Color Palette

**Primary Colors**:
```css
--color-primary: #ed1c24;        /* Red */
--color-primary-dark: #c41820;   /* Darker red for hover states */
--color-primary-light: #ff4d54;  /* Lighter red for accents */

--color-black: #000000;
--color-white: #ffffff;
```

**Neutral Shades** (for neumorphic effects):
```css
--color-bg-light: #e8e8e8;       /* Light background */
--color-bg-base: #d4d4d4;        /* Base background */
--color-bg-dark: #b8b8b8;        /* Dark background */

--color-surface: #f0f0f0;        /* Card/surface color */
--color-text-primary: #1a1a1a;   /* Primary text */
--color-text-secondary: #666666; /* Secondary text */
```

**State Colors**:
```css
--color-success: #10b981;
--color-warning: #f59e0b;
--color-error: #ef4444;
--color-info: #3b82f6;
```

---

## Post-Neumorphism Style

### Core Principles

1. **Soft Shadows**: Elements appear to extrude from or inset into the background
2. **Subtle Depth**: Minimal elevation with tactile feel
3. **Clean Surfaces**: Smooth, rounded edges
4. **Interactive Feedback**: Elements respond to user interaction
5. **3D Illusion**: Light source from top-left creates depth

### Shadow System

**Elevation Levels**:

```css
/* Raised (Extruded) Elements */
--shadow-raised-sm:
  2px 2px 4px rgba(0, 0, 0, 0.1),
  -2px -2px 4px rgba(255, 255, 255, 0.7);

--shadow-raised-md:
  4px 4px 8px rgba(0, 0, 0, 0.12),
  -4px -4px 8px rgba(255, 255, 255, 0.8);

--shadow-raised-lg:
  6px 6px 12px rgba(0, 0, 0, 0.15),
  -6px -6px 12px rgba(255, 255, 255, 0.9);

/* Inset (Pressed) Elements */
--shadow-inset-sm:
  inset 2px 2px 4px rgba(0, 0, 0, 0.1),
  inset -2px -2px 4px rgba(255, 255, 255, 0.7);

--shadow-inset-md:
  inset 4px 4px 8px rgba(0, 0, 0, 0.12),
  inset -4px -4px 8px rgba(255, 255, 255, 0.8);
```

**Usage**:
- Default state: `raised-sm`
- Hover state: `raised-md`
- Active/pressed state: `inset-sm`
- Focused state: `raised-md` + focus ring

---

## Bento Box Layout System

### Grid Structure

The bento box layout uses CSS Grid to create modular, card-based layouts with varying sizes.

```css
.bento-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  padding: 24px;
}

/* Size Variants */
.bento-item--small {
  grid-column: span 1;
  grid-row: span 1;
}

.bento-item--medium {
  grid-column: span 2;
  grid-row: span 1;
}

.bento-item--large {
  grid-column: span 2;
  grid-row: span 2;
}

.bento-item--wide {
  grid-column: span 3;
  grid-row: span 1;
}
```

### Layout Patterns

**Dashboard Grid**:
```
┌─────────┬─────────┬─────────┐
│ Stats 1 │ Stats 2 │ Stats 3 │
├─────────┴─────────┼─────────┤
│   Chart Area      │ Actions │
│                   │         │
├───────────────────┴─────────┤
│   Recent Activity Table     │
└─────────────────────────────┘
```

**Product Grid**:
```
┌───────┬───────┬───────┬───────┐
│   P1  │   P2  │   P3  │   P4  │
├───────┼───────┼───────┼───────┤
│   P5  │   P6  │   P7  │   P8  │
└───────┴───────┴───────┴───────┘
```

---

## Component Specifications

### 1. Neumorphic Button

```css
.neuro-button {
  padding: 12px 24px;
  border-radius: 12px;
  border: none;
  background: var(--color-surface);
  box-shadow: var(--shadow-raised-sm);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.neuro-button:hover {
  box-shadow: var(--shadow-raised-md);
  transform: translateY(-1px);
}

.neuro-button:active {
  box-shadow: var(--shadow-inset-sm);
  transform: translateY(0);
}

.neuro-button--primary {
  background: var(--color-primary);
  color: white;
  box-shadow:
    4px 4px 8px rgba(237, 28, 36, 0.3),
    -4px -4px 8px rgba(255, 255, 255, 0.1);
}
```

### 2. Neumorphic Card

```css
.neuro-card {
  background: var(--color-surface);
  border-radius: 16px;
  padding: 24px;
  box-shadow: var(--shadow-raised-md);
  transition: all 0.3s ease;
}

.neuro-card:hover {
  box-shadow: var(--shadow-raised-lg);
  transform: translateY(-2px);
}

.neuro-card--interactive:active {
  box-shadow: var(--shadow-inset-sm);
}
```

### 3. Neumorphic Input

```css
.neuro-input {
  padding: 12px 16px;
  border: none;
  border-radius: 12px;
  background: var(--color-surface);
  box-shadow: var(--shadow-inset-sm);
  font-size: 16px;
  transition: all 0.2s ease;
}

.neuro-input:focus {
  outline: none;
  box-shadow:
    var(--shadow-inset-md),
    0 0 0 3px rgba(237, 28, 36, 0.2);
}
```

### 4. Neumorphic Select Dropdown

```css
.neuro-select {
  position: relative;
  padding: 12px 16px;
  border-radius: 12px;
  background: var(--color-surface);
  box-shadow: var(--shadow-raised-sm);
  cursor: pointer;
  transition: all 0.2s ease;
}

.neuro-select:hover {
  box-shadow: var(--shadow-raised-md);
}

.neuro-select--open {
  box-shadow: var(--shadow-inset-sm);
}

.neuro-select__dropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: var(--color-surface);
  border-radius: 12px;
  box-shadow: var(--shadow-raised-lg);
  max-height: 300px;
  overflow-y: auto;
  z-index: 100;
}
```

### 5. Fitment Badge (3D)

```css
.neuro-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  box-shadow: var(--shadow-raised-sm);
  transition: all 0.2s ease;
}

.neuro-badge--fits {
  background: linear-gradient(145deg, #11c56d, #0ea860);
  color: white;
  box-shadow:
    3px 3px 6px rgba(16, 185, 129, 0.3),
    -3px -3px 6px rgba(255, 255, 255, 0.1);
}

.neuro-badge--no-fit {
  background: linear-gradient(145deg, #f87171, #ef4444);
  color: white;
  box-shadow:
    3px 3px 6px rgba(239, 68, 68, 0.3),
    -3px -3px 6px rgba(255, 255, 255, 0.1);
}
```

### 6. Vehicle Selector Widget

```css
.neuro-vehicle-selector {
  background: var(--color-surface);
  border-radius: 20px;
  padding: 32px;
  box-shadow: var(--shadow-raised-lg);
}

.neuro-vehicle-selector__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 24px;
}

.neuro-vehicle-selector__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
```

---

## Typography

### Font Stack

```css
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono: 'Fira Code', 'Courier New', monospace;
```

### Type Scale

```css
--text-xs: 12px;
--text-sm: 14px;
--text-base: 16px;
--text-lg: 18px;
--text-xl: 20px;
--text-2xl: 24px;
--text-3xl: 30px;
--text-4xl: 36px;
```

### Font Weights

```css
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

---

## Spacing System

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
```

---

## Border Radius

```css
--radius-sm: 8px;
--radius-md: 12px;
--radius-lg: 16px;
--radius-xl: 20px;
--radius-full: 9999px;
```

---

## Animations

### Transitions

```css
--transition-fast: 150ms ease;
--transition-base: 200ms ease;
--transition-slow: 300ms ease;
```

### Keyframe Animations

```css
@keyframes neuro-pulse {
  0%, 100% {
    box-shadow: var(--shadow-raised-sm);
  }
  50% {
    box-shadow: var(--shadow-raised-md);
  }
}

@keyframes neuro-press {
  0% {
    box-shadow: var(--shadow-raised-sm);
    transform: translateY(0);
  }
  100% {
    box-shadow: var(--shadow-inset-sm);
    transform: translateY(1px);
  }
}
```

---

## Responsive Breakpoints

```css
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
--breakpoint-2xl: 1536px;
```

---

## Accessibility

### Focus States

All interactive elements must have visible focus indicators:

```css
.neuro-element:focus-visible {
  outline: none;
  box-shadow:
    var(--shadow-raised-md),
    0 0 0 3px rgba(237, 28, 36, 0.4);
}
```

### Color Contrast

- Primary red (#ed1c24) on white: AAA compliant
- Black text on white: AAA compliant
- White text on red: AA compliant

### Touch Targets

Minimum touch target size: 44x44px for mobile devices

---

## Component Examples

### Example: Bento Dashboard

```jsx
<div className="bento-grid">
  <div className="neuro-card bento-item--small">
    <h3>Total Products</h3>
    <p className="stat">1,234</p>
  </div>

  <div className="neuro-card bento-item--small">
    <h3>Vehicles</h3>
    <p className="stat">45,678</p>
  </div>

  <div className="neuro-card bento-item--small">
    <h3>Fitments</h3>
    <p className="stat">8,910</p>
  </div>

  <div className="neuro-card bento-item--large">
    <h3>Sales by Vehicle Type</h3>
    <Chart data={salesData} />
  </div>

  <div className="neuro-card bento-item--medium">
    <h3>Quick Actions</h3>
    <button className="neuro-button neuro-button--primary">
      Import Data
    </button>
  </div>
</div>
```

---

## Implementation Checklist

- [ ] Create CSS custom properties file with all design tokens
- [ ] Build base neumorphic component library
- [ ] Implement bento grid system
- [ ] Create component documentation with examples
- [ ] Test across browsers and devices
- [ ] Validate accessibility compliance
- [ ] Create Figma/Sketch design files
- [ ] Build interactive component playground

---

*Design System Version*: 1.0.0
*Last Updated*: 2025-12-31
