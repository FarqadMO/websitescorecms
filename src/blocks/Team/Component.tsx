'use client'

import React from 'react'
import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'
import { Github, Linkedin, Mail, Twitter } from 'lucide-react'

type Props = {
  className?: string
  title?: string
  description?: string
  layout?: 'grid' | 'grid-4'
  members?: {
    name: string
    role: string
    bio?: string
    image: any
    socialLinks?: Array<{
      platform?: 'linkedin' | 'twitter' | 'github' | 'email'
      url?: string
    }>
  }[]
}

const iconMap = {
  linkedin: Linkedin,
  twitter: Twitter,
  github: Github,
  email: Mail,
}

export const TeamBlock: React.FC<Props> = ({
  className,
  title,
  description,
  layout = 'grid',
  members = [],
}) => {
  if (!members || members.length === 0) return null

  const gridCols = layout === 'grid-4' ? 'md:grid-cols-4' : 'md:grid-cols-3'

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

        {/* Team Grid */}
        <div className={cn('grid grid-cols-1 sm:grid-cols-2 gap-8', gridCols)}>
          {members.map((member, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-xl bg-card border border-border hover:shadow-xl transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-muted">
                {member.image && (
                  <Media
                    resource={member.image}
                    fill
                    imgClassName="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-1">{member.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>

                {member.bio && (
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{member.bio}</p>
                )}

                {/* Social Links */}
                {member.socialLinks && member.socialLinks.length > 0 && (
                  <div className="flex gap-3 pt-4 border-t border-border">
                    {member.socialLinks.map((link, j) => {
                      if (!link.platform || !link.url) return null
                      const Icon = iconMap[link.platform]
                      return (
                        <a
                          key={j}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg hover:bg-muted transition-colors"
                          aria-label={link.platform}
                        >
                          {Icon && <Icon size={18} className="text-foreground hover:text-primary" />}
                        </a>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
