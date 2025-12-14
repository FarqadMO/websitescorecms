# 🚀 Quick Start Guide - Professional Visual Builder

## Get Started in 5 Minutes

### Step 1: Generate Types

After installing the new blocks, generate TypeScript types:

```bash
pnpm payload generate:types
```

### Step 2: Update Tailwind Safelist

Add these to your `tailwind.config.mjs` safelist (critical for dynamic classes):

```javascript
safelist: [
  // Grid columns (1-12)
  'grid-cols-1', 'grid-cols-2', 'grid-cols-3', 'grid-cols-4',
  'grid-cols-5', 'grid-cols-6', 'grid-cols-7', 'grid-cols-8',
  'grid-cols-9', 'grid-cols-10', 'grid-cols-11', 'grid-cols-12',

  // Responsive grid columns
  'md:grid-cols-1', 'md:grid-cols-2', 'md:grid-cols-3', 'md:grid-cols-4',
  'lg:grid-cols-1', 'lg:grid-cols-2', 'lg:grid-cols-3', 'lg:grid-cols-4',

  // Column spans
  'col-span-1', 'col-span-2', 'col-span-3', 'col-span-4',
  'col-span-5', 'col-span-6', 'col-span-7', 'col-span-8',
  'col-span-9', 'col-span-10', 'col-span-11', 'col-span-12',

  'md:col-span-1', 'md:col-span-2', 'md:col-span-3', 'md:col-span-4',
  'lg:col-span-1', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-4',

  // Row spans
  'row-span-1', 'row-span-2', 'row-span-3', 'row-span-4', 'row-span-5',

  // Spacing utilities
  'p-0', 'p-1', 'p-2', 'p-3', 'p-4', 'p-6', 'p-8', 'p-12', 'p-16', 'p-24',
  'pt-0', 'pt-1', 'pt-2', 'pt-3', 'pt-4', 'pt-6', 'pt-8', 'pt-12', 'pt-16', 'pt-24',
  'gap-0', 'gap-1', 'gap-2', 'gap-3', 'gap-4', 'gap-6', 'gap-8', 'gap-12',

  // Border radius
  'rounded-none', 'rounded-xs', 'rounded-sm', 'rounded-base', 'rounded-md',
  'rounded-lg', 'rounded-xl', 'rounded-2xl', 'rounded-3xl', 'rounded-full',

  // Shadows
  'shadow-none', 'shadow-xs', 'shadow-sm', 'shadow-base', 'shadow-md',
  'shadow-lg', 'shadow-xl', 'shadow-2xl',

  // Max widths
  'max-w-xs', 'max-w-sm', 'max-w-md', 'max-w-lg', 'max-w-xl',
  'max-w-2xl', 'max-w-3xl',
]
```

### Step 3: Start Development Server

```bash
pnpm dev
```

### Step 4: Create Your First Page

1. Navigate to **http://localhost:3000/admin**
2. Go to **Pages** → **Create New**
3. In the **Content** tab, click **Add Block**
4. Select **Advanced Hero** (at the top of the list)

### Step 5: Configure the Advanced Hero

Fill in these fields to match the reference screenshot:

- **Layout Type**: "Split with Image (Left/Right)"
- **Content Alignment**: "Left"
- **Eyebrow Text**: "About Us"
- **Eyebrow Icon**: "circle"
- **Main Heading**: "Transforming Tomorrow Together"
- **Highlighted Words**:
  - Add word: "Tomorrow"
  - Highlight Style: "Underline Accent"
  - Accent Color: `#ef4444`
- **Description**: "T964 is a technology and connectivity investment group that designs, builds, operates, and maintains transformative businesses across high-growth sectors."
- **Links**:
  - Add 2 links with appearance "default" and "outline"

#### Media Section:
- **Primary Image**: Upload a building/office image
- **Secondary Image**: Upload a workspace/laptop image
- **Image Position**: "Right"
- **Image Shadow**: "XL"
- **Image Border Radius**: "XL"

#### Statistics:
- Add 3 stats: `10+`, `50+`, `2`
- Labels: "Years", "Projects", "Countries"
- Color: `#ef4444`

#### Feature Highlight:
- **Enable Feature Highlight**: ✓
- **Icon**: "zap"
- **Title**: "Innovation First"
- **Description**: "Leading transformation across high-growth sectors"

### Step 6: Add More Blocks

Try these block combinations:

#### **Two-Column Content Section**

Add **Grid Block**:
- Columns (Desktop): 2
- Columns (Tablet): 2
- Columns (Mobile): 1
- Gap: LG (24px)

Add items with **Image + Text** or **Card** content

#### **Feature Cards**

Add **Card Grid Block**:
- Grid Columns: 3 (desktop), 2 (tablet), 1 (mobile)
- Add 3-6 cards with icons, titles, descriptions
- Hover Effect: "Lift"

#### **Image + Text Split**

Add **Image + Text Block**:
- Layout: "Image Right"
- Upload image
- Add heading, description, feature list
- Add CTAs

---

## 🎨 Design Tokens Usage

### In Your Custom Components

```typescript
import { designTokens } from '@/design-system/tokens'

// Use spacing
const padding = designTokens.spacing[8] // '2rem' (32px)

// Use colors
const primaryColor = designTokens.colors.primary[500]

// Use shadows
const shadow = designTokens.shadows.xl

// Use gradients
const gradient = designTokens.gradients.ocean
```

### In Block Configurations

```typescript
import { spacingOptions, radiusOptions } from '@/design-system/config'

{
  name: 'padding',
  type: 'select',
  options: spacingOptions,
  defaultValue: '6',
}
```

---

## 🧩 Block Templates

### Hero Section (Like Screenshot)

```typescript
{
  blockType: 'advancedHero',
  layout: 'split-image',
  contentAlignment: 'left',
  eyebrow: 'About Us',
  heading: 'Transforming Tomorrow Together',
  highlightedWords: [
    { word: 'Tomorrow', highlightStyle: 'underline', color: '#ef4444' }
  ],
  description: 'Your company description...',
  media: {
    primaryImage: {...},
    secondaryImage: {...},
    imagePosition: 'right',
    imageShadow: 'xl',
    imageRadius: 'xl',
  },
  statistics: [
    { value: '10+', label: 'Years', color: '#ef4444' },
  ],
  featureHighlight: {
    enabled: true,
    icon: 'zap',
    title: 'Innovation First',
    description: 'Leading transformation...',
  },
}
```

### Three-Column Feature Grid

```typescript
{
  blockType: 'grid',
  gridSettings: {
    columns: 3,
    columnsTablet: 2,
    columnsMobile: 1,
    gap: '6',
  },
  items: [
    {
      columnSpan: { desktop: 1, tablet: 1, mobile: 1 },
      content: [
        // Add nested blocks here
      ],
      itemDesign: {
        background: { type: 'color', color: '#ffffff' },
        border: { style: 'solid', width: 1, color: '#e5e5e5', radius: { preset: 'lg' } },
        shadow: { preset: 'md' },
        padding: '6',
      },
    },
    // Repeat for more items...
  ],
}
```

### Card Grid with Hover Effects

```typescript
{
  blockType: 'cardGrid',
  heading: 'Our Services',
  description: 'What we offer',
  gridColumns: { desktop: '3', tablet: '2', mobile: '1' },
  cards: [
    {
      icon: 'zap',
      eyebrow: 'Fast',
      title: 'Lightning Speed',
      description: 'Blazing fast performance',
      link: { label: 'Learn More', url: '/services' },
      cardStyle: { hoverEffect: 'lift' },
    },
    // Add more cards...
  ],
}
```

---

## 🛠️ Common Tasks

### Add Spacing to a Block

```typescript
spacing: {
  paddingTop: '16',    // 4rem (64px)
  paddingBottom: '16',
  paddingLeft: '4',    // 1rem (16px)
  paddingRight: '4',
}
```

### Add Background Gradient

```typescript
background: {
  type: 'gradient',
  gradient: 'ocean', // or 'sunset', 'forest', 'fire'
}
```

### Add Custom Border Radius Per Corner

```typescript
border: {
  style: 'solid',
  width: 1,
  color: '#e5e5e5',
  radius: {
    customCorners: true,
    topLeft: 'xl',
    topRight: 'none',
    bottomRight: 'xl',
    bottomLeft: 'none',
  },
}
```

### Add Shadow

```typescript
shadow: {
  preset: 'xl', // or 'sm', 'md', 'lg', '2xl', 'glow'
}
```

### Enable Animations

```typescript
animation: {
  type: 'fadeUp',
  duration: 0.5,
  delay: 0.2,
}
```

---

## 📱 Responsive Design

All blocks support responsive settings. Example:

### Grid Block Responsive Columns

```typescript
gridSettings: {
  columns: 4,         // Desktop: 4 columns
  columnsTablet: 2,   // Tablet: 2 columns
  columnsMobile: 1,   // Mobile: 1 column
}
```

### Column Span Per Breakpoint

```typescript
columnSpan: {
  desktop: 2,   // Span 2 columns on desktop
  tablet: 1,    // Span 1 column on tablet
  mobile: 1,    // Span 1 column on mobile
}
```

---

## 🎯 Tips & Tricks

### 1. Use Container Control

Toggle between full-width and constrained layouts:

```typescript
container: {
  enabled: true,
  maxWidth: 'xl', // 1280px
}
```

### 2. Layer Blocks Creatively

Use **negative margins** to create overlapping sections:

```typescript
spacing: {
  marginTop: '-16', // Pull block up 64px
}
```

### 3. Create Visual Hierarchy

Use **shadows** and **backgrounds** to create depth:

- Cards: `shadow-md` + `bg-white`
- Sections: `shadow-lg` + gradient background
- Floating elements: `shadow-2xl`

### 4. Highlight Important Text

Use the **Advanced Hero** highlighted words feature:

```typescript
highlightedWords: [
  { word: 'Innovation', highlightStyle: 'gradient' },
  { word: 'Tomorrow', highlightStyle: 'underline', color: '#ef4444' },
]
```

### 5. Optimize Performance

- Use lazy loading for images (automatically handled by Media component)
- Limit animations on mobile (check animation settings)
- Use appropriate image sizes (Payload generates responsive sizes)

---

## 🐛 Troubleshooting

### Issue: Dynamic classes not applying

**Solution**: Add classes to Tailwind safelist (see Step 2)

### Issue: Block not appearing in admin

**Solution**:
1. Check block is imported in `src/collections/Pages/index.ts`
2. Run `pnpm payload generate:types`
3. Restart dev server

### Issue: TypeScript errors

**Solution**: Run `pnpm payload generate:types` after any config changes

### Issue: Images not loading

**Solution**: Check media is uploaded to Payload and relations are correct

---

## 📚 Next Steps

1. **Read Full Documentation**: `VISUAL_BUILDER_DOCS.md`
2. **Customize Theme**: Go to Admin → Globals → Theme Settings
3. **Create Custom Blocks**: Follow the "How to Add New Blocks" section
4. **Explore Design Tokens**: Check `src/design-system/tokens.ts`

---

## 🎉 You're Ready!

You now have a professional visual builder system that rivals WordPress but with:

✅ Better performance (Next.js + static generation)
✅ Type safety (TypeScript throughout)
✅ Modern UI (2025 design standards)
✅ Full control (every aspect is customizable)
✅ Developer-friendly (reusable components and utilities)

**Start building beautiful pages! 🚀**
