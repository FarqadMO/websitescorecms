'use client'

import React, { useState } from 'react'
import { useField } from '@payloadcms/ui'
import { isLightColor } from '@/utilities/colorUtils'

export const colorPalettes = {
  default: {
    name: 'Default',
    colors: {
      primary: '#1a1a1a',
      secondary: '#f0f0f0',
      accent: '#e0e0e0',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
    },
  },
  ocean: {
    name: 'Ocean',
    colors: {
      primary: '#0369a1',
      secondary: '#e0f2fe',
      accent: '#0ea5e9',
      success: '#059669',
      warning: '#d97706',
      error: '#dc2626',
    },
  },
  sunset: {
    name: 'Sunset',
    colors: {
      primary: '#ea580c',
      secondary: '#fef3c7',
      accent: '#fb923c',
      success: '#16a34a',
      warning: '#eab308',
      error: '#f87171',
    },
  },
  forest: {
    name: 'Forest',
    colors: {
      primary: '#166534',
      secondary: '#dcfce7',
      accent: '#4ade80',
      success: '#15803d',
      warning: '#ca8a04',
      error: '#dc2626',
    },
  },
  royal: {
    name: 'Royal',
    colors: {
      primary: '#6d28d9',
      secondary: '#ede9fe',
      accent: '#a78bfa',
      success: '#059669',
      warning: '#f59e0b',
      error: '#ef4444',
    },
  },
  minimal: {
    name: 'Minimal',
    colors: {
      primary: '#000000',
      secondary: '#ffffff',
      accent: '#f5f5f5',
      success: '#22c55e',
      warning: '#eab308',
      error: '#ff6b6b',
    },
  },
}

type ColorKey = keyof typeof colorPalettes['default']['colors']

type Props = {
  path: string
  label: string
  required?: boolean
}

export const PaletteSelectorField: React.FC<Props> = ({ path, label, required }) => {
  const { value, setValue } = useField<string>({ path })
  const [selectedPalette, setSelectedPalette] = useState<string>(value || 'default')
  const [customMode, setCustomMode] = useState(false)
  const [customColors, setCustomColors] = useState<Record<ColorKey, string>>(
    value && value.startsWith('{') ? JSON.parse(value) : colorPalettes['default'].colors
  )

  const handlePaletteSelect = (paletteKey: string) => {
    setSelectedPalette(paletteKey)
    setCustomMode(false)
    const palette = colorPalettes[paletteKey as keyof typeof colorPalettes]
    if (palette) {
      setCustomColors(palette.colors)
      setValue(JSON.stringify(palette.colors))
    }
  }

  const handleColorChange = (key: ColorKey, newColor: string) => {
    const updated = { ...customColors, [key]: newColor }
    setCustomColors(updated)
    setCustomMode(true)
    setSelectedPalette('custom')
    setValue(JSON.stringify(updated))
  }

  return (
    <div className="field-type">
      <label className="field-label">
        {label}
        {required && <span className="required">*</span>}
      </label>

      {/* Preset Palettes */}
      <div className="mb-6">
        <p className="text-sm font-medium mb-3">Preset Palettes</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {Object.entries(colorPalettes).map(([key, palette]) => (
            <button
              key={key}
              onClick={() => handlePaletteSelect(key)}
              className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                selectedPalette === key && !customMode
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-border hover:border-gray-400'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {Object.entries(palette.colors)
                    .slice(0, 3)
                    .map(([colorKey, color]) => (
                      <div
                        key={`${key}-${colorKey}`}
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                </div>
                <span>{palette.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Color Editor */}
      <div className="mb-4">
        <p className="text-sm font-medium mb-3 flex items-center gap-2">
          <input
            type="checkbox"
            checked={customMode}
            onChange={(e) => setCustomMode(e.target.checked)}
            id="custom-mode"
          />
          <label htmlFor="custom-mode" className="cursor-pointer">
            Custom Colors
          </label>
        </p>
      </div>

      {/* Color Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
        {Object.entries(customColors).map(([key, color]) => (
          <div key={key} className="flex flex-col gap-2">
            <label className="text-xs font-medium capitalize">{key}</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={color}
                onChange={(e) => handleColorChange(key as ColorKey, e.target.value)}
                className="w-10 h-10 p-1 rounded cursor-pointer border border-border"
              />
              <input
                type="text"
                value={color}
                onChange={(e) => handleColorChange(key as ColorKey, e.target.value)}
                className="flex-1 text-xs p-1 border border-border rounded font-mono"
                placeholder="#000000"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Preview */}
      <div className="mt-4 p-4 border border-border rounded-lg bg-gray-50 dark:bg-gray-900">
        <p className="text-sm font-medium mb-2">Preview</p>
        <div className="flex gap-2 flex-wrap">
          {Object.entries(customColors).map(([key, color]) => (
            <div
              key={key}
              title={key}
              className="w-8 h-8 rounded-lg border border-gray-300 shadow-sm"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
