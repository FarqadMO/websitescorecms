'use client'

import React, { useState } from 'react'
import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

type Props = {
  className?: string
  title?: string
  description?: string
  layout?: 'carousel' | 'grid'
  testimonials?: {
    quote: string
    author: string
    role?: string
    company?: string
    image?: any
    rating?: number
  }[]
}

export const TestimonialsBlock: React.FC<Props> = ({
  className,
  title,
  description,
  layout = 'carousel',
  testimonials = [],
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  if (!testimonials || testimonials.length === 0) return null

  return (
    <div className={cn('py-16 md:py-24', className)}>
      <div className="container mx-auto px-4">
        {/* Header */}
        {(title || description) && (
          <div className="text-center mb-16 max-w-2xl mx-auto">
            {title && <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>}
            {description && <p className="text-muted-foreground text-lg">{description}</p>}
          </div>
        )}

        {/* Carousel Layout */}
        {layout === 'carousel' && (
          <div className="relative max-w-4xl mx-auto">
            {/* Testimonial Card */}
            <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-lg">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonials[currentIndex].rating || 5 }).map((_, i) => (
                  <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg md:text-xl font-medium mb-8 italic text-foreground">
                "{testimonials[currentIndex].quote}"
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                {testimonials[currentIndex].image && (
                  <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                    <Media
                      resource={testimonials[currentIndex].image}
                      fill
                      imgClassName="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="font-semibold text-foreground">{testimonials[currentIndex].author}</p>
                  {testimonials[currentIndex].role && (
                    <p className="text-sm text-muted-foreground">{testimonials[currentIndex].role}</p>
                  )}
                  {testimonials[currentIndex].company && (
                    <p className="text-sm text-muted-foreground">{testimonials[currentIndex].company}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prevSlide}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={cn('w-2 h-2 rounded-full transition-all', {
                      'bg-primary w-8': i === currentIndex,
                      'bg-border': i !== currentIndex,
                    })}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Indicator */}
            <p className="text-center text-sm text-muted-foreground mt-4">
              {currentIndex + 1} / {testimonials.length}
            </p>
          </div>
        )}

        {/* Grid Layout */}
        {layout === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating || 5 }).map((_, j) => (
                    <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-sm md:text-base mb-6 italic text-muted-foreground">
                  "{testimonial.quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  {testimonial.image && (
                    <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <Media
                        resource={testimonial.image}
                        fill
                        imgClassName="object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-sm">{testimonial.author}</p>
                    {testimonial.role && (
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
