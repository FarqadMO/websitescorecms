'use client'

import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'
import Link from 'next/link'
import { DynamicIcon } from '@/components/DynamicIcon'
import { motion } from 'framer-motion'

type Property = {
  title: string
  description: string
  price?: string
  location?: string
  bedrooms?: number
  bathrooms?: number
  sqft?: number
  image?: {
    id: string
    url: string
    alt: string
  }
  gallery?: {
    image: {
      id: string
      url: string
      alt: string
    }
  }[]
  link?: {
    url: string
    label: string
  }
}

type Props = {
  title: string
  description?: string
  properties: Property[]
  style: 'grid' | 'list' | 'carousel' | 'map'
}

export const PropertyListingsComponent: React.FC<Props> = ({
  title,
  description,
  properties,
  style,
}) => {
  const renderPropertyCard = (property: Property, index: number) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        'group relative overflow-hidden rounded-lg border bg-card shadow-sm transition-all hover:shadow-md',
        style === 'list' && 'flex flex-col md:flex-row',
      )}
    >
      {property.image && (
        <div className={cn(
          'aspect-video overflow-hidden rounded-t-lg md:rounded-l-lg md:rounded-t-none',
          style === 'list' ? 'md:w-1/3' : ''
        )}>
          <Media
            resource={property.image}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
      )}
      <div className={cn(
        'p-6',
        style === 'list' ? 'md:flex-1' : ''
      )}>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xl font-semibold text-foreground">{property.title}</h3>
          {property.price && (
            <span className="text-lg font-bold text-primary">{property.price}</span>
          )}
        </div>
        {property.location && (
          <p className="mb-2 text-sm text-muted-foreground flex items-center">
            <DynamicIcon name="MapPin" className="mr-1 h-4 w-4" />
            {property.location}
          </p>
        )}
        <div className="mb-4 flex gap-4 text-sm text-muted-foreground">
          {property.bedrooms && (
            <span className="flex items-center">
              <DynamicIcon name="Bed" className="mr-1 h-4 w-4" />
              {property.bedrooms} beds
            </span>
          )}
          {property.bathrooms && (
            <span className="flex items-center">
              <DynamicIcon name="Bath" className="mr-1 h-4 w-4" />
              {property.bathrooms} baths
            </span>
          )}
          {property.sqft && (
            <span className="flex items-center">
              <DynamicIcon name="Square" className="mr-1 h-4 w-4" />
              {property.sqft} sqft
            </span>
          )}
        </div>
        <p className="mb-4 text-muted-foreground line-clamp-3">{property.description}</p>
        {property.link && (
          <Link
            href={property.link.url}
            className="inline-flex items-center text-primary hover:text-primary/80"
          >
            {property.link.label}
            <DynamicIcon name="ArrowRight" className="ml-1 h-4 w-4" />
          </Link>
        )}
      </div>
    </motion.div>
  )

  return (
    <section className="py-24 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-foreground">{title}</h2>
          {description && (
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{description}</p>
          )}
        </div>

        {style === 'grid' && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map(renderPropertyCard)}
          </div>
        )}

        {style === 'list' && (
          <div className="space-y-6">
            {properties.map(renderPropertyCard)}
          </div>
        )}

        {style === 'carousel' && (
          <div className="overflow-hidden">
            <div className="flex gap-6 overflow-x-auto pb-4">
              {properties.map(renderPropertyCard)}
            </div>
          </div>
        )}

        {style === 'map' && (
          <div className="relative">
            {/* Placeholder for map integration */}
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Map view coming soon</p>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {properties.map(renderPropertyCard)}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
