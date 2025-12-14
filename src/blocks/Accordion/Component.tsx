import React from 'react'
import { cn } from '@/utilities/ui'

type Props = {
  className?: string
  title?: string
  items?: {
      question: string
      answer: string
      id?: string
  }[]
}

export const AccordionBlock: React.FC<Props> = ({ className, title, items }) => {
  return (
    <div className={cn('container mx-auto px-4 py-16', className)}>
      {title && <h2 className="text-3xl font-bold text-center mb-12">{title}</h2>}
      <div className="max-w-3xl mx-auto space-y-4">
        {items?.map((item, i) => (
          <details key={item.id || i} className="group border rounded-lg bg-card open:ring-1 ring-[var(--primary)]/20">
            <summary className="flex cursor-pointer items-center justify-between p-6 font-medium list-none">
                <span>{item.question}</span>
                <span className="transition-transform group-open:rotate-180">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down"><path d="m6 9 6 6 6-6"/></svg>
                </span>
            </summary>
            <div className="px-6 pb-6 text-muted-foreground animate-in slide-in-from-top-2 fade-in duration-200">
                {item.answer}
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
