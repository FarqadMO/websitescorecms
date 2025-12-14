'use client'

import React, { useState, useMemo } from 'react'
import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'
import { X } from 'lucide-react'

type Props = {
  className?: string
  title?: string
  description?: string
  layout?: 'grid' | 'grid-4' | 'masonry'
  images?: Array<{
    image: any
    title?: string
    category?: string
    description?: string
  }>
}

export const GalleryBlock: React.FC<Props> = ({
  className,
  title,
  description,
  layout = 'grid',
  images = [],
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  if (!images || images.length === 0) return null

  // Get unique categories
  const categories = useMemo(() => {
    const cats = images
      .map((img) => img.category)
      .filter((cat) => cat !== undefined && cat !== null)
    return ['All', ...Array.from(new Set(cats))]
  }, [images])

  // Filter images
  const filteredImages = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'All') {
      return images
    }
    return images.filter((img) => img.category === selectedCategory)
  }, [images, selectedCategory])

  const gridCols = layout === 'grid-4' ? 'md:grid-cols-4' : 'md:grid-cols-3'

  return (
    <div className={cn('py-16 md:py-24', className)}>
      <div className="container mx-auto px-4">
        {/* Header */}
        {(title || description) && (
          <div className="text-center mb-12 max-w-2xl mx-auto">
            {title && <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>}
            {description && <p className="text-muted-foreground text-lg">{description}</p>}
          </div>
        )}

        {/* Category Filter */}
        {categories.length > 1 && (
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category === 'All' ? null : category)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all',
                  selectedCategory === (category === 'All' ? null : category)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted hover:bg-muted/80 text-foreground'
                )}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Gallery Grid */}
        <div
          className={cn(
            'grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6',
            gridCols,
            layout === 'masonry' && 'auto-rows-max'
          )}
        >
          {filteredImages.map((item, i) => (
            <button
              key={i}
              onClick={() => setSelectedIndex(i)}
              className="relative group overflow-hidden rounded-lg bg-muted aspect-square hover:shadow-lg transition-all duration-300"
            >
              {item.image && (
                <Media
                  resource={item.image}
                  fill
                  imgClassName="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  {item.title && <p className="font-semibold">{item.title}</p>}
                  {item.category && <p className="text-sm text-gray-200">{item.category}</p>}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && filteredImages[selectedIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          {/* Close Button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              setSelectedIndex(null)
            }}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
            aria-label="Close gallery"
          >
            <X size={24} className="text-white" />
          </button>

          {/* Image Container */}
          <div
            className="relative max-w-4xl max-h-[80vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {filteredImages[selectedIndex].image && (
              <Media
                resource={filteredImages[selectedIndex].image}
                imgClassName="max-h-[80vh] max-w-full object-contain"
              />
            )}

            {/* Info */}
            {(filteredImages[selectedIndex].title || filteredImages[selectedIndex].description) && (
              <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-white p-4">
                {filteredImages[selectedIndex].title && (
                  <p className="font-semibold">{filteredImages[selectedIndex].title}</p>
                )}
                {filteredImages[selectedIndex].description && (
                  <p className="text-sm text-gray-300">{filteredImages[selectedIndex].description}</p>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              setSelectedIndex((prev) =>
                prev === 0 ? filteredImages.length - 1 : (prev ?? 0) - 1
              )
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/20 rounded-lg transition-colors text-white"
            aria-label="Previous image"
          >
            ←
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              setSelectedIndex((prev) =>
                prev === filteredImages.length - 1 ? 0 : (prev ?? -1) + 1
              )
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/20 rounded-lg transition-colors text-white"
            aria-label="Next image"
          >
            →
          </button>
        </div>
      )}
    </div>
  )
}
