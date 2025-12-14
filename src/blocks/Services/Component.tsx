'use client'

import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'
import Link from 'next/link'
import { DynamicIcon } from '@/components/DynamicIcon'
import { motion } from 'framer-motion'

type Service = {
  title: string
  description: string
  iconType?: 'upload' | 'icon'
  icon?: {
    id: string
    url: string
    alt: string
  }
  iconName?: string
  image?: {
    id: string
    url: string
    alt: string
  }
  link?: {
    url: string
    label: string
  }
}

type Props = {
  title: string
  description?: string
  services: Service[]
  style: 'grid' | 'list' | 'carousel' | 'bento'
}

export const ServicesComponent: React.FC<Props> = ({
  title,
  description,
  services,
  style,
}) => {
  const renderServiceCard = (service: Service, index: number) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        'group relative overflow-hidden rounded-xl border border-border/50 bg-card p-8 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/20',
        style === 'bento' && 'aspect-square p-6',
      )}
    >
      {service.image && (
        <div className="mb-4 aspect-video overflow-hidden rounded-md">
          <Media
            resource={service.image}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
      )}
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-primary/5">
        {service.iconType === 'icon' && service.iconName ? (
          <DynamicIcon name={service.iconName} className="h-8 w-8 text-primary" />
        ) : service.iconType === 'upload' && service.icon ? (
          <Media resource={service.icon} imgClassName="h-8 w-8 object-contain" />
        ) : (
          <DynamicIcon name="Star" className="h-8 w-8 text-primary" />
        )}
      </div>
      <h3 className="mb-3 text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{service.title}</h3>
      <p className="mb-6 text-muted-foreground leading-relaxed">{service.description}</p>
      {service.link && service.link.url && (
        <Link
          href={service.link.url}
          className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-all hover:bg-primary hover:text-primary-foreground"
        >
          {service.link.label || 'Learn More'}
          <DynamicIcon name="ArrowRight" className="h-4 w-4" />
        </Link>
      )}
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
            {services.map(renderServiceCard)}
          </div>
        )}

        {style === 'list' && (
          <div className="space-y-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col gap-4 rounded-xl border border-border/50 bg-card p-8 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/20 md:flex-row"
              >
                {service.image && (
                  <div className="aspect-video w-full overflow-hidden rounded-md md:w-1/3">
                    <Media resource={service.image} className="h-full w-full object-cover" />
                  </div>
                )}
                <div className="flex-1">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-primary/5">
                    {service.iconType === 'icon' && service.iconName ? (
                      <DynamicIcon name={service.iconName} className="h-6 w-6 text-primary" />
                    ) : service.iconType === 'upload' && service.icon ? (
                      <Media resource={service.icon} imgClassName="h-6 w-6 object-contain" />
                    ) : (
                      <DynamicIcon name="Star" className="h-6 w-6 text-primary" />
                    )}
                  </div>
                  <h3 className="mb-3 text-3xl font-bold text-foreground group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="mb-6 text-muted-foreground leading-relaxed">{service.description}</p>
                  {service.link && service.link.url && (
                    <Link
                      href={service.link.url}
                      className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-all hover:bg-primary hover:text-primary-foreground"
                    >
                      {service.link.label || 'Learn More'}
                      <DynamicIcon name="ArrowRight" className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {style === 'carousel' && (
          <div className="overflow-hidden">
            <div className="flex gap-6 overflow-x-auto pb-4">
              {services.map(renderServiceCard)}
            </div>
          </div>
        )}

        {style === 'bento' && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  'group relative overflow-hidden rounded-xl border border-border/50 bg-card p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/20',
                  index % 3 === 0 ? 'md:col-span-2 md:row-span-2' : 'aspect-square',
                )}
              >
                {service.image && (
                  <div className="mb-3 aspect-square overflow-hidden rounded-md">
                    <Media
                      resource={service.image}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-primary/5">
                  {service.iconType === 'icon' && service.iconName ? (
                    <DynamicIcon name={service.iconName} className="h-6 w-6 text-primary" />
                  ) : service.iconType === 'upload' && service.icon ? (
                    <Media resource={service.icon} imgClassName="h-6 w-6 object-contain" />
                  ) : (
                    <DynamicIcon name="Star" className="h-6 w-6 text-primary" />
                  )}
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground line-clamp-3 leading-relaxed">{service.description}</p>
                {service.link && service.link.url && (
                  <Link
                    href={service.link.url}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-medium text-primary transition-all hover:bg-primary hover:text-primary-foreground"
                  >
                    {service.link.label || 'Learn More'}
                    <DynamicIcon name="ArrowRight" className="h-3 w-3" />
                  </Link>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
