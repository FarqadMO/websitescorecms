import React from 'react'
import { cn } from '@/utilities/ui'
import { CMSLink } from '@/components/Link'
import { Check } from 'lucide-react'

type Props = {
  className?: string
  plans?: {
      title: string
      price: string
      features?: { feature?: string; id?: string }[]
      isPopular?: boolean
      links?: any[]
      id?: string
  }[]
}

export const PricingBlock: React.FC<Props> = ({ className, plans }) => {
  return (
    <div className={cn('container mx-auto px-4 py-16', className)}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans?.map((plan, i) => (
          <div 
             key={plan.id || i} 
             className={cn("p-8 rounded-2xl border transition-all duration-300 flex flex-col", {
                 'border-[var(--primary)] shadow-lg scale-105 relative z-10 bg-card': plan.isPopular,
                 'border-border bg-background/50 hover:shadow-md': !plan.isPopular
             })}
          >
            {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--primary)] text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                </div>
            )}
            <h3 className="text-2xl font-bold mb-2">{plan.title}</h3>
            <div className="text-4xl font-bold mb-6">{plan.price}</div>
            
            <ul className="space-y-3 mb-8 flex-1">
                {plan.features?.map((f, j) => (
                    <li key={j} className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-[var(--primary)]" />
                        <span className="text-muted-foreground">{f.feature}</span>
                    </li>
                ))}
            </ul>

            {plan.links && plan.links.length > 0 && (
                 <div className="mt-auto">
                     <CMSLink {...plan.links[0].link} className="w-full justify-center" appearance={plan.isPopular ? 'default' : 'outline'} />
                 </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
