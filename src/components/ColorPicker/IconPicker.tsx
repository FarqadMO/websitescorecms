'use client'

import React, { useState, useMemo } from 'react'
import { useField } from '@payloadcms/ui'
import * as LucideIcons from 'lucide-react'
import { Search, X } from 'lucide-react'

// List of commonly used Lucide React icons that actually exist
const allIconNames = [
  'Rocket', 'Zap', 'Shield', 'Heart', 'Star', 'Settings', 'Home', 'Mail',
  'Bell', 'User', 'Search', 'ChevronRight', 'Plus', 'Trash2', 'Edit', 'Copy',
  'Download', 'Upload', 'Eye', 'EyeOff', 'LogOut', 'LogIn', 'Menu', 'X', 'Check',
  'AlertCircle', 'Info', 'HelpCircle', 'Calendar', 'Clock', 'MapPin', 'Phone', 'Globe',
  'Code', 'Database', 'Server', 'Cloud', 'Terminal', 'Git', 'Package', 'Layers', 'Grid',
  'List', 'BarChart', 'TrendingUp', 'DollarSign', 'CreditCard', 'Gift', 'Award', 'Target',
  'Flag', 'Lock', 'Unlock', 'Key', 'Link', 'Unlink', 'Share2', 'MessageSquare', 'Send',
  'Paperclip', 'Image', 'Video', 'Music', 'Volume2', 'Wifi', 'Bluetooth', 'Battery',
  'Sun', 'Moon', 'CloudRain', 'Wind', 'Droplet', 'Flame', 'Leaf',
  'Coffee', 'Smile', 'ThumbsUp', 'MessageCircle', 'Bookmark', 'Archive', 'Inbox', 'Folder',
  'FileText', 'PieChart', 'Activity', 'Briefcase', 'Compass', 'Cpu', 'Layout', 'Lightbulb',
  'Maximize', 'Minimize', 'Monitor', 'Printer', 'Tablet', 'Watch',
  'Github', 'Twitter', 'Linkedin', 'Facebook', 'Instagram',
]

// Filter to only icons that actually exist in LucideIcons
const availableIconNames = allIconNames.filter(name => (LucideIcons as any)[name])

interface IconPickerFieldProps {
  path: string
  label: string
  required?: boolean
}

export const IconPickerField: React.FC<IconPickerFieldProps> = ({ path, label, required }) => {
  const { value, setValue } = useField<string>({ path })
  const [searchTerm, setSearchTerm] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const filteredIcons = useMemo(() => {
    return availableIconNames.filter((name) =>
      name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [searchTerm])

  const handleSelectIcon = (iconName: string) => {
    setValue(iconName)
    setIsOpen(false)
    setSearchTerm('')
  }

  const handleClear = () => {
    setValue('')
    setSearchTerm('')
  }

  const getIconComponent = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName]
    return Icon || null
  }

  const selectedIcon = value ? getIconComponent(value) : null

  return (
    <div className="field-type">
      <label className="field-label">
        {label}
        {required && <span className="required">*</span>}
      </label>

      <div className="space-y-3">
        {/* Selected Icon Preview */}
        <div className="flex items-center gap-3 p-3 border border-border rounded-lg bg-muted/30">
          {selectedIcon ? (
            <div className="w-10 h-10 flex items-center justify-center text-primary">
              {React.createElement(selectedIcon, { size: 24 })}
            </div>
          ) : null}
          <div className="flex-1">
            <p className="text-sm font-medium">
              {value ? `Selected: ${value}` : 'No icon selected'}
            </p>
          </div>
          {value && (
            <button
              onClick={handleClear}
              className="p-2 hover:bg-muted rounded transition-colors"
              aria-label="Clear icon"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Icon Picker Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-2 border border-border rounded-lg bg-background hover:bg-muted transition-colors text-sm font-medium"
        >
          {isOpen ? 'Hide' : 'Show'} Icon Library
        </button>

        {/* Icon Picker Panel */}
        {isOpen && (
          <div className="border border-border rounded-lg p-4 bg-muted/20 space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                placeholder="Search icons..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                autoFocus
              />
            </div>

            {/* Icon Grid */}
            <div className="grid grid-cols-4 md:grid-cols-6 gap-2 max-h-64 overflow-y-auto">
              {filteredIcons.length > 0 ? (
                filteredIcons.map((iconName) => {
                  const Icon = getIconComponent(iconName)
                  // Safety check: only render if icon exists
                  if (!Icon) return null
                  return (
                    <button
                      key={iconName}
                      onClick={() => handleSelectIcon(iconName)}
                      className={`flex flex-col items-center justify-center gap-1 p-3 rounded-lg border-2 transition-all ${
                        value === iconName
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50 hover:bg-muted/50'
                      }`}
                      title={iconName}
                    >
                      <div className="w-6 h-6 flex items-center justify-center text-foreground">
                        {React.createElement(Icon, { size: 20 })}
                      </div>
                      <span className="text-xs text-center text-muted-foreground truncate max-w-full">
                        {iconName}
                      </span>
                    </button>
                  )
                })
              ) : (
                <div className="col-span-4 md:col-span-6 text-center py-8 text-muted-foreground text-sm">
                  No icons found matching "{searchTerm}"
                </div>
              )}
            </div>

            <p className="text-xs text-muted-foreground">
              {filteredIcons.length} icon{filteredIcons.length !== 1 ? 's' : ''} available
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
