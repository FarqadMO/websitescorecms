/**
 * Design System Configuration for Payload CMS
 * Provides field definitions and options for consistent design controls across all blocks
 */

import type { Field } from 'payload'
import { designTokens } from './tokens'

// Spacing options for dropdowns
export const spacingOptions = [
  { label: 'None', value: '0' },
  { label: 'XS (4px)', value: '1' },
  { label: 'SM (8px)', value: '2' },
  { label: 'MD (12px)', value: '3' },
  { label: 'Base (16px)', value: '4' },
  { label: 'LG (24px)', value: '6' },
  { label: 'XL (32px)', value: '8' },
  { label: '2XL (48px)', value: '12' },
  { label: '3XL (64px)', value: '16' },
  { label: '4XL (96px)', value: '24' },
  { label: '5XL (128px)', value: '32' },
]

// Border radius options
export const radiusOptions = [
  { label: 'None', value: 'none' },
  { label: 'XS (2px)', value: 'xs' },
  { label: 'SM (4px)', value: 'sm' },
  { label: 'Base (6px)', value: 'base' },
  { label: 'MD (8px)', value: 'md' },
  { label: 'LG (12px)', value: 'lg' },
  { label: 'XL (16px)', value: 'xl' },
  { label: '2XL (24px)', value: '2xl' },
  { label: '3XL (32px)', value: '3xl' },
  { label: 'Full (rounded)', value: 'full' },
]

// Shadow options
export const shadowOptions = [
  { label: 'None', value: 'none' },
  { label: 'XS', value: 'xs' },
  { label: 'SM', value: 'sm' },
  { label: 'Base', value: 'base' },
  { label: 'MD', value: 'md' },
  { label: 'LG', value: 'lg' },
  { label: 'XL', value: 'xl' },
  { label: '2XL', value: '2xl' },
  { label: 'Inner', value: 'inner' },
  { label: 'Glow', value: 'glow' },
]

// Container width options
export const containerOptions = [
  { label: 'Full Width', value: 'full' },
  { label: 'XS (320px)', value: 'xs' },
  { label: 'SM (640px)', value: 'sm' },
  { label: 'MD (768px)', value: 'md' },
  { label: 'LG (1024px)', value: 'lg' },
  { label: 'XL (1280px)', value: 'xl' },
  { label: '2XL (1536px)', value: '2xl' },
  { label: '3XL (1920px)', value: '3xl' },
]

// Color theme options
export const colorThemeOptions = [
  { label: 'Default', value: 'default' },
  { label: 'Primary', value: 'primary' },
  { label: 'Secondary', value: 'secondary' },
  { label: 'Accent', value: 'accent' },
  { label: 'Success', value: 'success' },
  { label: 'Warning', value: 'warning' },
  { label: 'Error', value: 'error' },
  { label: 'Neutral', value: 'neutral' },
  { label: 'Custom', value: 'custom' },
]

// Gradient preset options
export const gradientOptions = [
  { label: 'None', value: 'none' },
  { label: 'Primary', value: 'primary' },
  { label: 'Secondary', value: 'secondary' },
  { label: 'Ocean', value: 'ocean' },
  { label: 'Sunset', value: 'sunset' },
  { label: 'Forest', value: 'forest' },
  { label: 'Fire', value: 'fire' },
  { label: 'Violet', value: 'violet' },
  { label: 'Mesh', value: 'mesh' },
  { label: 'Custom', value: 'custom' },
]

// Alignment options
export const alignmentOptions = [
  { label: 'Start', value: 'start' },
  { label: 'Center', value: 'center' },
  { label: 'End', value: 'end' },
  { label: 'Stretch', value: 'stretch' },
]

// Justification options
export const justifyOptions = [
  { label: 'Start', value: 'start' },
  { label: 'Center', value: 'center' },
  { label: 'End', value: 'end' },
  { label: 'Between', value: 'between' },
  { label: 'Around', value: 'around' },
  { label: 'Evenly', value: 'evenly' },
]

// Flex direction options
export const flexDirectionOptions = [
  { label: 'Row', value: 'row' },
  { label: 'Row Reverse', value: 'row-reverse' },
  { label: 'Column', value: 'column' },
  { label: 'Column Reverse', value: 'column-reverse' },
]

// Responsive breakpoint options
export const breakpointOptions = [
  { label: 'All Screens', value: 'all' },
  { label: 'Mobile First', value: 'mobile' },
  { label: 'Tablet and Up', value: 'tablet' },
  { label: 'Desktop and Up', value: 'desktop' },
]

// Animation preset options
export const animationPresets = [
  { label: 'None', value: 'none' },
  { label: 'Fade In', value: 'fadeIn' },
  { label: 'Fade Up', value: 'fadeUp' },
  { label: 'Fade Down', value: 'fadeDown' },
  { label: 'Fade Left', value: 'fadeLeft' },
  { label: 'Fade Right', value: 'fadeRight' },
  { label: 'Zoom In', value: 'zoomIn' },
  { label: 'Zoom Out', value: 'zoomOut' },
  { label: 'Slide Up', value: 'slideUp' },
  { label: 'Slide Down', value: 'slideDown' },
  { label: 'Slide Left', value: 'slideLeft' },
  { label: 'Slide Right', value: 'slideRight' },
  { label: 'Scale', value: 'scale' },
  { label: 'Rotate', value: 'rotate' },
  { label: 'Bounce', value: 'bounce' },
]

// Typography scale options
export const typographyScaleOptions = [
  { label: 'XS (12px)', value: 'xs' },
  { label: 'SM (14px)', value: 'sm' },
  { label: 'Base (16px)', value: 'base' },
  { label: 'LG (18px)', value: 'lg' },
  { label: 'XL (20px)', value: 'xl' },
  { label: '2XL (24px)', value: '2xl' },
  { label: '3XL (30px)', value: '3xl' },
  { label: '4XL (36px)', value: '4xl' },
  { label: '5XL (48px)', value: '5xl' },
  { label: '6XL (60px)', value: '6xl' },
  { label: '7XL (72px)', value: '7xl' },
  { label: '8XL (96px)', value: '8xl' },
  { label: '9XL (128px)', value: '9xl' },
]

// Font weight options
export const fontWeightOptions = [
  { label: 'Thin (100)', value: 'thin' },
  { label: 'Extra Light (200)', value: 'extralight' },
  { label: 'Light (300)', value: 'light' },
  { label: 'Normal (400)', value: 'normal' },
  { label: 'Medium (500)', value: 'medium' },
  { label: 'Semibold (600)', value: 'semibold' },
  { label: 'Bold (700)', value: 'bold' },
  { label: 'Extra Bold (800)', value: 'extrabold' },
  { label: 'Black (900)', value: 'black' },
]

// Object fit options for images
export const objectFitOptions = [
  { label: 'Cover', value: 'cover' },
  { label: 'Contain', value: 'contain' },
  { label: 'Fill', value: 'fill' },
  { label: 'None', value: 'none' },
  { label: 'Scale Down', value: 'scale-down' },
]

// Background type options
export const backgroundTypeOptions = [
  { label: 'None', value: 'none' },
  { label: 'Solid Color', value: 'color' },
  { label: 'Gradient', value: 'gradient' },
  { label: 'Image', value: 'image' },
  { label: 'Pattern', value: 'pattern' },
  { label: 'Video', value: 'video' },
]

// Border style options
export const borderStyleOptions = [
  { label: 'None', value: 'none' },
  { label: 'Solid', value: 'solid' },
  { label: 'Dashed', value: 'dashed' },
  { label: 'Dotted', value: 'dotted' },
  { label: 'Double', value: 'double' },
]

// Opacity options
export const opacityOptions = [
  { label: '0%', value: '0' },
  { label: '10%', value: '10' },
  { label: '20%', value: '20' },
  { label: '30%', value: '30' },
  { label: '40%', value: '40' },
  { label: '50%', value: '50' },
  { label: '60%', value: '60' },
  { label: '70%', value: '70' },
  { label: '80%', value: '80' },
  { label: '90%', value: '90' },
  { label: '100%', value: '100' },
]

export { designTokens }
