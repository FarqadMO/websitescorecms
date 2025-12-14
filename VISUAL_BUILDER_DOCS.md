# Professional Visual Builder - Complete Documentation

## Overview

This is a **professional-grade, fully customizable visual builder** for Payload CMS that enables you to create high-end, enterprise-level layouts like modern corporate websites. Built with 2025 UI/UX standards.

## Key Features

✅ **Design Token System** - Centralized design tokens for colors, spacing, typography, shadows, and transitions
✅ **Universal Grid Block** - Powerful 1-12 column grid with nested content and responsive breakpoints
✅ **Advanced Hero Block** - Enterprise-grade hero sections with layered images and highlight effects
✅ **Reusable Field Groups** - Standardized design controls (spacing, backgrounds, borders, shadows, layout)
✅ **Professional Block Library** - Image+Text, Card Grids, and more customizable components
✅ **Theme-Aware** - All blocks respect global theme settings and design tokens
✅ **TypeScript-First** - Fully typed with auto-generated Payload types
✅ **WordPress-like Flexibility** - But cleaner, more structured, and developer-friendly

---

## Folder Structure

```
src/
├── design-system/
│   ├── tokens.ts              # Design tokens (spacing, colors, shadows, etc.)
│   └── config.ts              # Field options and configuration
├── fields/
│   └── designFields.ts        # Reusable field groups for blocks
├── blocks/
│   ├── index.ts               # Block registry and exports
│   ├── RenderBlocks.tsx       # Universal block renderer
│   ├── AdvancedHero/          # Enterprise hero component
│   │   ├── config.ts
│   │   └── Component.tsx
│   ├── Grid/                  # Universal grid system
│   │   ├── config.ts
│   │   └── Component.tsx
│   ├── ImageText/             # Image + text split layouts
│   │   ├── config.ts
│   │   └── Component.tsx
│   └── CardGrid/              # Professional card layouts
│       ├── config.ts
│       └── Component.tsx
├── utilities/
│   └── designUtils.ts         # Design utility functions
└── globals/
    └── ThemeSettings.ts       # Enhanced theme configuration
```

---

## Design Token System

### What Are Design Tokens?

Design tokens are the **single source of truth** for your design system. They ensure consistency across all blocks and components.

**Location**: `src/design-system/tokens.ts`

### Available Token Categories

#### 1. Spacing Scale
Based on 4px grid system (0, 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px, 128px, etc.)

```typescript
import { designTokens } from '@/design-system/tokens'

designTokens.spacing[4]  // '1rem' (16px)
designTokens.spacing[8]  // '2rem' (32px)
designTokens.spacing[12] // '3rem' (48px)
```

#### 2. Typography Scale
Font sizes from XS (12px) to 9XL (128px), weights, line heights, letter spacing

```typescript
designTokens.typography.fontSizes['5xl'] // '3rem' (48px)
designTokens.typography.fontWeights.bold // '700'
```

#### 3. Border Radius
From none to 3XL (32px) and full (rounded)

```typescript
designTokens.radius.xl   // '1rem' (16px)
designTokens.radius.full // '9999px'
```

#### 4. Shadows (Elevation System)
9 levels: xs, sm, base, md, lg, xl, 2xl, inner, glow

```typescript
designTokens.shadows.xl  // '0 25px 50px -12px rgb(0 0 0 / 0.25)'
designTokens.shadows.glow // '0 0 20px 0 rgb(var(--primary) / 0.3)'
```

#### 5. Color Palette (2025 Standards)
Modern neutral, primary, accent, success, warning, and error scales

```typescript
designTokens.colors.primary[500] // '#0ea5e9'
designTokens.colors.neutral[900] // '#171717'
```

#### 6. Gradient Presets
Pre-built professional gradients: primary, ocean, sunset, forest, fire, mesh

```typescript
designTokens.gradients.ocean  // 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
designTokens.gradients.mesh   // Complex radial gradient mesh
```

#### 7. Transitions
Timing functions for smooth animations

```typescript
designTokens.transitions.smooth // 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)'
designTokens.transitions.elastic // 'all 500ms cubic-bezier(0.68, -0.55, 0.265, 1.55)'
```

---

## Reusable Field Groups

**Location**: `src/fields/designFields.ts`

These field groups provide consistent design controls across all blocks. Import and add them to any block's fields array.

### Available Field Groups

#### 1. `spacingFields`
Control padding and margin (top, right, bottom, left) with preset options.

```typescript
import { spacingFields } from '@/fields/designFields'

fields: [
  spacingFields,
  // ... other fields
]
```

#### 2. `backgroundFields`
Configure backgrounds: solid color, gradient (with presets), image, or pattern. Includes overlay support for images/videos.

**Features**:
- Background type selector (none, color, gradient, image, pattern, video)
- Gradient presets or custom CSS gradient
- Image upload with size/position controls
- Overlay with color and opacity

#### 3. `borderFields`
Border styling and per-corner radius control.

**Features**:
- Border style (solid, dashed, dotted, double)
- Border width and color
- Radius presets or custom per-corner control

#### 4. `shadowFields`
Shadow/elevation system with presets or custom box-shadow.

#### 5. `layoutFields`
Flexbox controls: direction, alignment, justification, gap, wrap.

#### 6. `containerFields`
Control content width and container behavior (full-width or constrained).

**Max-width options**: xs, sm, md, lg, xl, 2xl, 3xl

#### 7. `typographyFields`
Font size, weight, and text color.

#### 8. `designControls`
**All-in-one**: Combines all field groups above for full design customization.

```typescript
import { designControls } from '@/fields/designFields'

fields: [
  designControls,
  // ... content fields
]
```

---

## Universal Grid Block

**Location**: `src/blocks/Grid/`

A powerful 1-12 column grid system with nested content blocks, responsive breakpoints, and per-item customization.

### Features

✅ Responsive columns (mobile, tablet, desktop)
✅ Adjustable gap (0-48px)
✅ Column/row spanning per item
✅ Nested blocks inside grid items
✅ Per-item design controls (background, border, shadow, padding)
✅ Auto-row height options (auto, min-content, max-content, equal height)
✅ Alignment controls (align-items, justify-items)

### Configuration

```typescript
{
  blockType: 'grid',
  gridSettings: {
    columns: 3,           // Desktop columns (1-12)
    columnsTablet: 2,     // Tablet columns (1-6)
    columnsMobile: 1,     // Mobile columns (1-2)
    gap: '6',             // Gap between items (24px)
    autoRows: '1fr',      // Equal height rows
    alignItems: 'stretch',
    justifyItems: 'start',
  },
  items: [
    {
      columnSpan: { desktop: 2, tablet: 1, mobile: 1 },
      rowSpan: 1,
      content: [...nested blocks...],
      itemDesign: {
        background: {...},
        border: {...},
        shadow: {...},
        padding: '6',
      },
    },
  ],
  container: { enabled: true, maxWidth: 'xl' },
  spacing: {...},
  background: {...},
}
```

### Use Cases

- **Two-column layouts** (text + image)
- **Feature grids** (3-4 column cards)
- **Asymmetric layouts** (spanning items)
- **Dashboard-style layouts** (multiple content areas)
- **Magazine layouts** (complex grid compositions)

---

## Advanced Hero Block

**Location**: `src/blocks/AdvancedHero/`

An enterprise-grade hero section matching modern corporate website standards (like the screenshot provided).

### Features

✅ **6 layout variants**: split-image, centered-bg, gradient-overlay, layered-images, minimal, high-impact
✅ **Highlighted words** with 4 styles: underline accent, background highlight, gradient text, bold color
✅ **Layered images** (primary + secondary with offset)
✅ **Statistics display** (key metrics below hero content)
✅ **Feature highlight card** (floating card with icon, title, description)
✅ **Image customization**: shadow, border radius, position
✅ **Responsive content alignment**: left, center, right
✅ **Eyebrow text** with optional icon
✅ **Multiple CTAs** with appearance options

### Configuration Example

```typescript
{
  blockType: 'advancedHero',
  layout: 'split-image',
  contentAlignment: 'left',
  eyebrow: 'About Us',
  eyebrowIcon: 'circle',
  heading: 'Transforming Tomorrow Together',
  highlightedWords: [
    {
      word: 'Tomorrow',
      highlightStyle: 'underline',
      color: '#ef4444',
    },
  ],
  description: 'T964 is a technology and connectivity investment group...',
  links: [
    { link: { label: 'Get Started', url: '/contact', appearance: 'default' } },
    { link: { label: 'Learn More', url: '/about', appearance: 'outline' } },
  ],
  media: {
    primaryImage: {...},
    secondaryImage: {...},
    imagePosition: 'right',
    imageShadow: 'xl',
    imageRadius: 'xl',
  },
  statistics: [
    { value: '10+', label: 'Years', color: '#ef4444' },
    { value: '50+', label: 'Projects', color: '#ef4444' },
    { value: '2', label: 'Countries', color: '#ef4444' },
  ],
  featureHighlight: {
    enabled: true,
    icon: 'zap',
    title: 'Innovation First',
    description: 'Leading transformation across high-growth sectors',
  },
}
```

### Highlight Styles Explained

1. **Underline** - Colored underline accent below text
2. **Background** - Solid background with white text
3. **Gradient** - Gradient text effect
4. **Color** - Bold colored text

---

## Image + Text Block

**Location**: `src/blocks/ImageText/`

Flexible image/text combination with multiple layout options.

### Features

✅ 5 layout options: image-right, image-left, image-top, image-bottom, overlapping
✅ Image aspect ratio control (1:1, 16:9, 4:5, 21:9, auto)
✅ Object-fit options (cover, contain, fill)
✅ Eyebrow text + heading + rich text content
✅ Feature list with icons
✅ Multiple CTAs
✅ Image border radius and shadow

### Use Cases

- About sections
- Feature highlights
- Service descriptions
- Product showcases
- Team introductions

---

## Card Grid Block

**Location**: `src/blocks/CardGrid/`

Professional card grid with hover effects and modern styling.

### Features

✅ Responsive column control (1-4 columns)
✅ Card image or icon
✅ Eyebrow, title, description
✅ Call-to-action links
✅ 4 hover effects: lift, glow, scale, border accent
✅ Per-card design overrides
✅ Default card styling (applies to all cards)

### Hover Effects

1. **Lift** - Card rises on hover with shadow increase
2. **Glow** - Primary color glow shadow
3. **Scale** - Card scales up 105%
4. **Border** - Border changes to primary color

### Use Cases

- Feature showcases
- Service listings
- Team member grids
- Blog post cards
- Product catalogs

---

## Design Utility Functions

**Location**: `src/utilities/designUtils.ts`

Helper functions to convert Payload field values to Tailwind CSS classes and inline styles.

### Available Functions

#### `getSpacingClasses(spacing)`
Converts spacing field to Tailwind padding/margin classes.

```typescript
const classes = getSpacingClasses(block.spacing)
// Returns: 'pt-8 pr-4 pb-8 pl-4 mt-0 mr-0 mb-0 ml-0'
```

#### `getBackgroundClasses(background)` & `getBackgroundStyles(background)`
Converts background field to classes and inline styles.

```typescript
const classes = getBackgroundClasses(block.background)
const styles = getBackgroundStyles(block.background)
```

#### `getBorderClasses(border)` & `getBorderStyles(border)`
Converts border field to classes and inline styles.

#### `getShadowClasses(shadow)` & `getShadowStyles(shadow)`
Converts shadow field to classes and inline styles.

#### `getLayoutClasses(layout)`
Converts layout field to flexbox classes.

#### `getTypographyClasses(typography)` & `getTypographyStyles(typography)`
Converts typography field to text classes and inline styles.

#### `getContainerClasses(container)`
Returns container wrapper classes.

#### `getDesignClasses(design)`
**All-in-one** - Returns combined classes and styles object.

```typescript
const { classes, styles } = getDesignClasses(block.design)

<div className={classes} style={styles}>
  {/* content */}
</div>
```

---

## Enhanced Theme Settings

**Location**: `src/globals/ThemeSettings.ts`

The global theme configuration has been upgraded with professional controls.

### New Settings

#### General
- Theme presets: Minimal, Real Estate, Corporate, Professional, Creative

#### Typography
- Heading font, body font
- Base font size (14px, 16px, 18px)

#### Colors
- Full color palette customization (uses existing PaletteSelector component)
- Dark mode enable/disable
- Dark mode default setting

#### Design Tokens
- Default section spacing
- Container padding
- Border radius preset
- Shadow intensity
- Enable/disable animations

#### Layout
- Max container width (sm to 3xl)
- Header style (transparent, solid, sticky)
- Footer style (minimal, standard, extended)

---

## How to Add New Blocks

### Step 1: Create Block Config

Create `src/blocks/MyBlock/config.ts`:

```typescript
import type { Block } from 'payload'
import { spacingFields, backgroundFields, borderFields, shadowFields } from '@/fields/designFields'
import { animationFields } from '@/fields/animationFields'

export const MyBlock: Block = {
  slug: 'myBlock',
  interfaceName: 'MyBlock',
  labels: {
    singular: 'My Block',
    plural: 'My Blocks',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
    },
    spacingFields,
    backgroundFields,
    borderFields,
    shadowFields,
    animationFields,
  ],
}
```

### Step 2: Create Component

Create `src/blocks/MyBlock/Component.tsx`:

```typescript
'use client'

import React from 'react'
import type { MyBlock } from '@/payload-types'
import { cn } from '@/utilities/cn'
import { AnimateBlock } from '@/components/AnimateBlock'
import { getSpacingClasses, getBackgroundClasses, getBorderClasses, getShadowClasses } from '@/utilities/designUtils'

type Props = MyBlock

export const MyBlockComponent: React.FC<Props> = (props) => {
  const { title, content, spacing, background, border, shadow, animation } = props

  const classes = cn(
    getSpacingClasses(spacing),
    getBackgroundClasses(background),
    getBorderClasses(border),
    getShadowClasses(shadow),
  )

  return (
    <AnimateBlock animation={animation}>
      <div className={classes}>
        <h2>{title}</h2>
        {/* Render content */}
      </div>
    </AnimateBlock>
  )
}
```

### Step 3: Register Block

Add to `src/blocks/index.ts`:

```typescript
export { MyBlock } from './MyBlock/config'
```

Add to `src/blocks/RenderBlocks.tsx`:

```typescript
import { MyBlockComponent } from '@/blocks/MyBlock/Component'

const blockComponents = {
  // ... existing blocks
  myBlock: MyBlockComponent,
}
```

### Step 4: Generate Types

```bash
pnpm payload generate:types
```

---

## Recommended Tailwind Safelist

Add these to `tailwind.config.mjs` safelist to ensure dynamic classes work:

```javascript
safelist: [
  // Grid columns
  ...Array.from({ length: 12 }, (_, i) => `grid-cols-${i + 1}`),
  ...Array.from({ length: 12 }, (_, i) => `md:grid-cols-${i + 1}`),
  ...Array.from({ length: 12 }, (_, i) => `lg:grid-cols-${i + 1}`),

  // Column spans
  ...Array.from({ length: 12 }, (_, i) => `col-span-${i + 1}`),
  ...Array.from({ length: 12 }, (_, i) => `md:col-span-${i + 1}`),
  ...Array.from({ length: 12 }, (_, i) => `lg:col-span-${i + 1}`),

  // Row spans
  ...Array.from({ length: 10 }, (_, i) => `row-span-${i + 1}`),

  // Spacing (0-64)
  ...['0', '1', '2', '3', '4', '5', '6', '7', '8', '10', '12', '14', '16', '20', '24', '32', '40', '48', '56', '64'].flatMap(n => [
    `p-${n}`, `pt-${n}`, `pr-${n}`, `pb-${n}`, `pl-${n}`,
    `m-${n}`, `mt-${n}`, `mr-${n}`, `mb-${n}`, `ml-${n}`,
    `gap-${n}`,
  ]),

  // Max widths
  'max-w-xs', 'max-w-sm', 'max-w-md', 'max-w-lg', 'max-w-xl', 'max-w-2xl', 'max-w-3xl',

  // Border radius
  ...['none', 'xs', 'sm', 'base', 'md', 'lg', 'xl', '2xl', '3xl', 'full'].map(r => `rounded-${r}`),

  // Shadows
  ...['none', 'xs', 'sm', 'base', 'md', 'lg', 'xl', '2xl', 'inner'].map(s => `shadow-${s}`),
]
```

---

## Best Practices

### 1. **Use Design Controls Consistently**
Always include `spacingFields`, `backgroundFields`, `borderFields`, `shadowFields` in your custom blocks for consistency.

### 2. **Leverage AnimateBlock**
Wrap your components in `<AnimateBlock>` to enable animations.

### 3. **Use Design Utilities**
Don't manually build class strings—use utility functions from `designUtils.ts`.

### 4. **Type Safety**
Always regenerate types after config changes: `pnpm generate:types`

### 5. **Responsive Design**
Use the responsive utilities and provide mobile/tablet/desktop options in your blocks.

### 6. **Theme Awareness**
Pull colors and spacing from design tokens rather than hardcoding values.

### 7. **Container Strategy**
Let users choose between full-width and constrained containers with `containerFields`.

---

## Migration from Existing Blocks

To upgrade an existing block to use the new design system:

1. Import design field groups
2. Add them to the block's fields array
3. Update the component to use design utilities
4. Wrap in `<AnimateBlock>`
5. Regenerate types

**Before**:
```typescript
fields: [
  { name: 'title', type: 'text' },
  { name: 'padding', type: 'select', options: [...] },
]
```

**After**:
```typescript
import { spacingFields, backgroundFields } from '@/fields/designFields'

fields: [
  { name: 'title', type: 'text' },
  spacingFields,
  backgroundFields,
]
```

---

## Troubleshooting

### Dynamic Classes Not Applying

**Solution**: Add classes to Tailwind safelist (see Recommended Tailwind Safelist section).

### Types Out of Sync

**Solution**: Run `pnpm payload generate:types` after any config changes.

### Block Not Rendering

**Solution**: Ensure block is registered in `RenderBlocks.tsx` and component is imported correctly.

### Animation Not Working

**Solution**: Verify `AnimateBlock` wrapper is present and animation prop is passed.

---

## Future Enhancements

Potential additions to the system:

- [ ] Visual drag-and-drop block editor in Payload admin
- [ ] Block presets library (one-click insertion)
- [ ] A/B testing support for blocks
- [ ] Block versioning and rollback
- [ ] Import/export block configurations
- [ ] Block performance analytics
- [ ] Custom CSS injection per block
- [ ] Responsive preview in admin
- [ ] Block templates marketplace

---

## Credits

Built with:
- **Payload CMS** - Headless CMS
- **Next.js 15** - React framework
- **Tailwind CSS** - Utility-first CSS
- **TypeScript** - Type safety
- **Framer Motion** - Animations (via AnimateBlock)
- **Lucide React** - Icon system

---

## Support

For questions or issues with the visual builder system:

1. Check this documentation
2. Review design tokens in `src/design-system/tokens.ts`
3. Inspect field definitions in `src/fields/designFields.ts`
4. Examine existing blocks for implementation patterns
5. Verify Tailwind safelist includes required classes

---

## Summary

You now have a **WordPress-like visual builder** but with:

✅ Better structure (TypeScript + Payload CMS)
✅ Modern UI standards (2025-level design tokens)
✅ Full customization (every block is editable)
✅ Professional quality (enterprise-grade components)
✅ Developer-friendly (reusable field groups, utilities)
✅ Type-safe (auto-generated types from config)

**Start building professional layouts in minutes, not hours.**
