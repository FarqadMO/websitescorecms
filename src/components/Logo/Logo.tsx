import clsx from 'clsx'
import React from 'react'
import { Media } from '@/components/Media'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
  data?: {
      logo?: any
      title?: string
  }
}

export const Logo = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, className, data } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'
  
  const siteLogo = data?.logo
  const siteTitle = data?.title || 'Payload'

  if (siteLogo && typeof siteLogo === 'object') {
       return (
         <div className={clsx('relative w-full h-full', className)}>
            <Media resource={siteLogo} priority={priority === 'high'} fill imgClassName="object-contain" />
         </div>
       )
  }

  return (
    <div className={clsx('text-xl font-bold', className)}>
        {siteTitle}
    </div>
  )
}
