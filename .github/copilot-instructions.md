# Copilot Instructions for WebsiteScore

## Project Overview

WebsiteScore is a Payload CMS-based content management and frontend system built with Next.js 15. It provides an enterprise-grade admin panel for managing website content (pages, posts, media) with a React-based public website. The architecture separates concerns into:

- **Backend**: Payload CMS (SQLite database) handling content, users, and business logic
- **Frontend**: Next.js App Router with server/client components rendering dynamic pages
- **Admin**: Payload's built-in admin panel (auto-generated route under `/admin`)

## Architecture Essentials

### Layout Builder Pattern

Pages and Posts use a **block-based layout system**. The content model has a `layout` field containing an array of reusable block components:

- **Where blocks are defined**: `src/blocks/` directory (15+ block types like Hero, Content, Features, etc.)
- **How blocks are registered**: Each block needs a `config` file (e.g., `Hero/config.ts`) defining the Payload field schema AND a `Component.tsx` for frontend rendering
- **How blocks are rendered**: `src/blocks/RenderBlocks.tsx` dynamically maps block types to React components using a `blockComponents` object
- **Key pattern**: Block config defines what editors can create; Component.tsx renders it on the frontend with Tailwind CSS styling

**Example flow**: Editor creates a Hero block in Payload → stored in page's `layout` array → `RenderBlocks` finds Hero component → renders with page data

### Data Access & Permissions

Three access control patterns in `src/access/`:

1. **`authenticated`**: Users only (admin/editor roles)
2. **`authenticatedOrPublished`**: Users see everything; public sees only `_status: 'published'` content
3. **`anyone`**: No restrictions

Collections (Pages, Posts, Users) use these access rules. Users have roles (`admin` or `editor`) affecting their permissions—check `src/collections/Users/index.ts` for role definitions.

### Collections & Content Model

- **Pages**: Publishable, draft-enabled, have hero and layout blocks
- **Posts**: Blog content, same block system as Pages, organized by Categories
- **Categories**: Nested taxonomy (uses Payload's nested-docs plugin)
- **Media**: Image uploads with focal point support and preset sizes
- **Users**: Auth-enabled with role-based access (see Users collection config)

All content uses `_status` field (`draft` | `published`) and `publishedAt` timestamps for publishing workflows.

## Critical Commands & Workflows

### Development
```bash
pnpm install              # Install dependencies (or `pnpm ii` if in workspace)
pnpm dev                  # Start Next.js dev server + Payload
pnpm payload generate:types  # Regenerate TypeScript types from payload.config.ts
```

### Building & Production
```bash
pnpm build                # Build Next.js (runs postbuild sitemap generation)
pnpm start                # Run production server (requires build first)
pnpm dev:prod             # Simulates production locally
```

### Testing
```bash
pnpm test                 # Run both integration + e2e tests
pnpm test:int             # Vitest integration tests (tests/int/)
pnpm test:e2e             # Playwright e2e tests (tests/e2e/)
```

### Code Quality
```bash
pnpm lint                 # ESLint check
pnpm lint:fix             # Fix linting issues
```

### Payload CMS Operations
```bash
pnpm payload              # Run Payload CLI (migrations, seed, etc.)
pnpm generate:importmap   # Regenerate admin import map after adding custom components
```

## Key Files & Patterns

### Configuration
- **`src/payload.config.ts`**: Main Payload CMS configuration; imports all collections, globals, plugins
- **`next.config.js`**: Next.js config with Payload integration; handles image remotePatterns and webpack extension aliasing
- **`tailwind.config.mjs`**: Tailwind with dark mode support (`data-theme="dark"` attribute) and safelist for dynamic column classes

### Paths & Routing
- **`@/*`** → `src/` (tsconfig path alias)
- **`@payload-config`** → `src/payload.config.ts`
- Frontend routes: `src/app/(frontend)/` with Next.js App Router
- Admin routes: **Auto-generated** by Payload at `/admin` (in `src/app/(payload)/`)

### Page Data Fetching
- Server-side rendering in `src/app/(frontend)/[slug]/page.tsx` uses `getPayload()` to query Payload directly
- Queries use `draft: false` for production, `draftMode()` hook for preview mode
- Hero and layout blocks are rendered via `RenderHero` and `RenderBlocks` components

### Payload Plugins
Active plugins (in `src/plugins/`):
- **Form Builder**: Custom form blocks in pages/posts
- **SEO**: Meta fields for title, description, image
- **Nested Docs**: Category hierarchy
- **Redirects**: URL redirect management
- **Search**: Full-text search indexing

## Code Conventions

### Styling
- **Tailwind CSS** with TailwindCSS Animate plugin
- Dark mode uses `data-theme="dark"` selector (not prefers-color-scheme)
- Component layout: responsive padding (e.g., `py-24`, `px-4 md:px-8`)
- Use `cn()` utility from `clsx` + `tailwind-merge` for conditional classes

### TypeScript
- **Strict mode enabled** (`tsconfig.json`)
- Types auto-generated in `src/payload-types.ts` from Payload config (run `pnpm generate:types` after config changes)
- Block components expect typed props from payload-types: `type Props = StepsBlock` pattern

### React Patterns
- **Server Components** by default in App Router; use `'use client'` only for interactive blocks (forms, animations)
- **Animations**: Framer Motion library used in multiple blocks for motion effects
- **Icons**: Lucide React icons throughout components
- **Media handling**: Custom `<Media />` component wraps image rendering with error handling

### Adding a New Block
1. Create directory: `src/blocks/MyBlock/`
2. Create `config.ts` with Payload field definition
3. Create `Component.tsx` with React component (mark `'use client'` if interactive)
4. Import and export in main block config file
5. Add component to `blockComponents` object in `RenderBlocks.tsx`
6. Run `pnpm generate:types` to update types

## Testing Strategy
- **Tailwind CSS** with TailwindCSS Animate plugin
- Dark mode uses `data-theme="dark"` selector (not prefers-color-scheme)
- Component layout: responsive padding (e.g., `py-24`, `px-4 md:px-8`)
- Use `cn()` utility from `clsx` + `tailwind-merge` for conditional classes

### TypeScript
- **Strict mode enabled** (`tsconfig.json`)
- Types auto-generated in `src/payload-types.ts` from Payload config (run `pnpm generate:types` after config changes)
- Block components expect typed props from payload-types: `type Props = StepsBlock` pattern

### React Patterns
- **Server Components** by default in App Router; use `'use client'` only for interactive blocks (forms, animations)
- **Animations**: Framer Motion library used in multiple blocks for motion effects
- **Icons**: Lucide React icons throughout components
- **Media handling**: Custom `<Media />` component wraps image rendering with error handling

## Theme & Color System

### Advanced Color Palette Management

The theme system supports **full color schema customization** through the admin panel (`Theme Settings > Colors`):

**Color Palette Selector** (`src/components/ColorPicker/PaletteSelector.tsx`):
- **Preset palettes**: Default, Ocean, Sunset, Forest, Royal, Minimal - quick-select color schemes
- **Custom mode**: Manually edit individual colors (primary, secondary, accent, success, warning, error)
- **Real-time preview**: Visual feedback of color selections
- **JSON storage**: Colors stored as JSON in `colorScheme` field in Payload

**Color Application Flow**:
1. Admin selects/customizes colors in Theme Settings
2. Colors saved as JSON: `{"primary":"#000000","secondary":"#ffffff",...}`
3. `ThemeConfigurationProvider` (server component) reads colors and:
   - Converts HEX to HSL format (Tailwind standard)
   - Injects CSS variables into `<style>` tag in `<head>`
   - Automatically derives foreground colors for contrast
4. All Tailwind classes using `text-primary`, `bg-secondary`, etc. respond immediately

**Color Utilities** (`src/utilities/colorUtils.ts`):
- `hexToHsl()`: Converts HEX to HSL for Tailwind variables
- `isLightColor()`: Detects if color is light/dark for contrast calculation
- `getContrastColor()`: Returns black (#000000) or white (#ffffff) for readable text

**CSS Variables Applied**:
```css
:root {
  --primary: [HSL value];
  --primary-foreground: [auto contrast];
  --secondary: [HSL value];
  --secondary-foreground: [auto contrast];
  --accent: [HSL value];
  --accent-foreground: [auto contrast];
  --success: [HSL value];
  --warning: [HSL value];
  --error: [HSL value];
}
```

**Adding new colors to palette**:
1. Edit `colorPalettes` object in `src/components/ColorPicker/PaletteSelector.tsx`
2. Add color key to each palette (e.g., `info: '#3b82f6'`)
3. Update `ColorScheme` type in `ThemeConfigurationProvider.tsx`
4. Colors auto-apply to entire website via CSS variables

### Dark Mode & Theme Switching

- **Dark mode toggle**: `data-theme="dark"` attribute on root `<div>` in `ThemeConfigurationProvider`
- **Tailwind dark mode**: Uses selector mode (`[data-theme="dark"]`), not system prefers-color-scheme
- **Fallback colors**: `globals.css` defines light and dark theme defaults if CSS variables aren't set

**Example dark mode styling**:
```tsx
<div className="bg-background dark:bg-zinc-900 text-foreground dark:text-gray-100" />
```

## Code Conventions

- **Integration Tests**: Vitest in `tests/int/` with jsdom environment; test React components and utilities
- **E2E Tests**: Playwright in `tests/e2e/`; runs against live dev server (`http://localhost:3000`)
- **Test Helpers**: Setup files in `vitest.setup.ts` for shared test utilities

## Environment & Deployment

- **Database**: SQLite (configured in `src/payload.config.ts` with `@payloadcms/db-sqlite`)
- **Next.js Version**: 15.4.8
- **Node Options**: `--no-deprecation` set globally (see package.json scripts)
- **Production URL**: Detected from `VERCEL_PROJECT_PRODUCTION_URL` or defaults to `http://localhost:3000`
- **Draft Mode**: Uses Next.js `draftMode()` for preview functionality

## Common Tasks

**Adding a global (like Header/Footer)**: Create config in `src/globals/`, import in `payload.config.ts`

**Creating a collection field**: Collections in `src/collections/` define fields as Payload array config; generate types afterward

**Custom component in admin**: Add to `src/components/`, register in `payload.config.ts` admin.components, run `pnpm generate:importmap`

**Modifying block styling**: Edit block's `Component.tsx` Tailwind classes; blocks auto-reload in dev mode

**Publishing workflow**: Set `publishedAt` and change `_status` to `published`; use access controls to restrict public visibility

## Available Page Layout Blocks

The system includes 20 professional, reusable block components supporting all themes:

### Content & Media Blocks
- **Content**: Rich text editor with Lexical editor
- **MediaBlock**: Image/video with captions and animations
- **Gallery**: Image gallery with lightbox, filtering, and 3 layout options (grid 3-col, grid 4-col, masonry)

### Marketing & Sales Blocks
- **Hero**: Page header block (6 variants: split-image, gradient-overlay, minimal, high-impact, medium-impact, low-impact)
- **Features**: Feature cards with icon or image support (4 styles: default, cards, hover-glow, glass)
- **Testimonials**: Client testimonials with carousel and grid layouts, star ratings
- **Team**: Team members grid with social links (2 layout options: 3-col, 4-col)
- **Pricing**: Pricing tables with multiple plan options
- **CallToAction**: CTA buttons with appearances (default, outline)

### Information & Data Blocks
- **Statement**: Bold statement/quote blocks
- **Statistics**: Animated stat counters with dark theme support
- **Steps**: Timeline/process steps (vertical and horizontal layouts)
- **Accordion**: Collapsible Q&A sections (FAQ functionality)
- **Banner**: Alert banners (info, warning, error, success styles)

### Advanced Blocks
- **Bento**: Grid layout builder with flexible item arrangement
- **Marquee**: Scrolling marquee/carousel
- **Archive**: Post/content archive with filtering
- **FormBlock**: Payload form integration with intro content
- **RelatedPosts**: Display related blog posts

**Block Features**:
✓ All blocks support animations (fade, slide, bounce via AnimateBlock wrapper)
✓ Full theme color support (primary, secondary, accent, success, warning, error)
✓ Dark mode enabled via CSS variables and Tailwind dark: classes
✓ Responsive design with mobile-first Tailwind classes
✓ TypeScript-safe with auto-generated types from payload-types.ts
