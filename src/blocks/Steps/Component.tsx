'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'

import type { StepsBlock as Props } from '@/payload-types'

export const StepsComponent: React.FC<Props> = ({ layout = 'vertical', steps }) => {
  if (!steps) return null

  return (
    <section className="py-24 bg-muted/30">
        <div className="container">
            {layout === 'vertical' ? (
                <div className="max-w-3xl mx-auto relative">
                     {/* Line */}
                     <div className="absolute left-4 lg:left-1/2 top-4 bottom-4 w-px bg-border -translate-x-1/2 hidden lg:block" />
                     <div className="absolute left-6 top-4 bottom-4 w-px bg-border -translate-x-1/2 lg:hidden" />

                     <div className="space-y-12 relative">
                         {steps.map((step, i) => (
                             <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className={cn("flex flex-col lg:flex-row gap-8 lg:gap-16 items-start relative box-border")}
                             >
                                 {/* Icon Marker */}
                                 <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-background dark:bg-zinc-700/50 border-4 border-primary dark:border-cyan-500 shadow-sm z-10 flex items-center justify-center text-lg font-bold text-primary dark:text-cyan-400 shrink-0">
                                     {i + 1}
                                 </div>

                                 {/* Mobile padding compensation */}
                                 <div className="lg:w-1/2 pl-20 lg:pl-0 lg:text-right w-full">
                                     {i % 2 !== 0 && ( /* Odd Index = Step 2, 4 (Even Steps) -> Left Side (Since this div is usually rendered left in flex row? Wait. *) */
                                     /* Wait. Flex row default: Child 1 (Left), Child 2 (Right).
                                        Here we have Div 1 (Left Side Container), Div 2 (Right Side Container).
                                        Div 1 has 'lg:text-right'. Usually means it's the LEFT column, text aligned right towards center.
                                        So if we want Even Steps (Index 1, 3) on Left:
                                        Then Index % 2 !== 0 should render content here.
                                     */
                                         <div className="lg:pr-16">
                                             <h3 className="text-2xl font-bold mb-2 dark:text-gray-100">{step.title}</h3>
                                             <p className="text-muted-foreground dark:text-gray-400">{step.description}</p>
                                             {step.media && (
                                                 <div className="mt-4 rounded-xl overflow-hidden border border-border shadow-sm bg-background p-2">
                                                     <Media resource={step.media} className="w-full h-auto rounded-lg" />
                                                 </div>
                                             )}
                                         </div>
                                     )}
                                     {i % 2 === 0 && <div className="hidden lg:block" />} {/* Spacer for Odd Steps (Right side) */}
                                 </div>

                                 <div className="lg:w-1/2 pl-20 lg:pl-0 lg:text-left w-full">
                                      {i % 2 === 0 && ( /* Even Index = Step 1, 3 (Odd Steps) -> Right Side */
                                         <div className="lg:pl-16">
                                             <h3 className="text-2xl font-bold mb-2 dark:text-gray-100">{step.title}</h3>
                                             <p className="text-muted-foreground dark:text-gray-400">{step.description}</p>
                                              {step.media && (
                                                 <div className="mt-4 rounded-xl overflow-hidden border border-border shadow-sm bg-background p-2">
                                                     <Media resource={step.media} className="w-full h-auto rounded-lg" />
                                                 </div>
                                             )}
                                         </div>
                                     )}
                                     {i % 2 !== 0 && <div className="hidden lg:block" />} {/* Spacer for Even Steps (Left side) */}
                                 </div>
                             </motion.div>
                         ))}
                     </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     {steps.map((step, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-card dark:bg-zinc-800/50 p-6 rounded-2xl border border-border dark:border-zinc-700/50 hover:shadow-lg dark:hover:shadow-lg transition-all"
                          >
                               <div className="w-12 h-12 rounded-full bg-primary/10 dark:bg-cyan-500/20 text-primary dark:text-cyan-400 flex items-center justify-center text-xl font-bold mb-6">
                                   {i + 1}
                               </div>
                               <h3 className="text-xl font-bold mb-3 dark:text-gray-100">{step.title}</h3>
                               <p className="text-muted-foreground dark:text-gray-400 mb-4">{step.description}</p>
                               {step.media && (
                                    <div className="rounded-lg overflow-hidden h-40 w-full relative">
                                        <Media resource={step.media} fill className="object-cover" />
                                    </div>
                                )}
                          </motion.div>
                     ))}
                </div>
            )}
        </div>
    </section>
  )
}
