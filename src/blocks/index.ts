/**
 * Professional Block Library - Export Configuration
 * Central registry of all available blocks for the visual builder
 */

// Existing blocks
export { Hero } from './Hero/config'
export { Content } from './Content/config'
export { MediaBlock } from './MediaBlock/config'
export { CallToAction } from './CallToAction/config'
export { Features } from './Features/config'
export { Testimonials } from './Testimonials/config'
export { Team } from './Team/config'
export { Pricing } from './Pricing/config'
export { Accordion } from './Accordion/config'
export { Banner } from './Banner/config'
export { Gallery } from './Gallery/config'
export { Statement } from './Statement/config'
export { Statistics } from './Statistics/config'
export { Steps } from './Steps/config'
export { ArchiveBlock } from './ArchiveBlock/config'
export { FormBlock as Form } from './Form/config'
export { RelatedPosts } from './RelatedPosts/config'
export { Bento } from './Bento/config'
export { Marquee } from './Marquee/config'

// New Professional Blocks
export { AdvancedHero } from './AdvancedHero/config'
export { GridBlock } from './Grid/config'
export { ImageTextBlock } from './ImageText/config'
export { CardGridBlock } from './CardGrid/config'

// Block categories for admin organization
export const blockCategories = {
  hero: {
    label: 'Hero Sections',
    blocks: ['hero', 'advancedHero'],
  },
  layout: {
    label: 'Layout & Structure',
    blocks: ['grid', 'bento'],
  },
  content: {
    label: 'Content',
    blocks: ['content', 'imageText', 'statement', 'accordion'],
  },
  media: {
    label: 'Media',
    blocks: ['mediaBlock', 'gallery', 'marquee'],
  },
  features: {
    label: 'Features & Benefits',
    blocks: ['features', 'steps', 'statistics'],
  },
  social: {
    label: 'Social Proof',
    blocks: ['testimonials', 'team'],
  },
  conversion: {
    label: 'Conversion',
    blocks: ['callToAction', 'pricing', 'form'],
  },
  cards: {
    label: 'Card Layouts',
    blocks: ['cardGrid'],
  },
  misc: {
    label: 'Miscellaneous',
    blocks: ['banner', 'archiveBlock', 'relatedPosts'],
  },
}

// Block presets for quick insertion
export const blockPresets = {
  heroSplit: {
    blockType: 'advancedHero',
    layout: 'split-image',
    heading: 'Your Powerful Headline Here',
    description: 'Supporting text that explains your value proposition',
  },
  twoColumnGrid: {
    blockType: 'grid',
    gridSettings: {
      columns: 2,
      columnsTablet: 2,
      columnsMobile: 1,
      gap: '6',
    },
  },
  threeCardFeatures: {
    blockType: 'cardGrid',
    gridColumns: {
      desktop: '3',
      tablet: '2',
      mobile: '1',
    },
  },
  imageTextSplit: {
    blockType: 'imageText',
    layout: 'image-right',
    heading: 'Feature Headline',
    description: 'Detailed description of your feature or benefit',
  },
}
