import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { HeroBlock } from '@/blocks/Hero/Component'
import { FeaturesBlock } from '@/blocks/Features/Component'
import { MarqueeBlock } from '@/blocks/Marquee/Component'
import { PricingBlock } from '@/blocks/Pricing/Component'
import { AccordionBlock } from '@/blocks/Accordion/Component'
import { StatementComponent } from '@/blocks/Statement/Component'
import { StepsComponent } from '@/blocks/Steps/Component'
import { BentoComponent } from '@/blocks/Bento/Component'
import { StatisticsComponent } from '@/blocks/Statistics/Component'
import { TestimonialsBlock } from '@/blocks/Testimonials/Component'
import { TeamBlock } from '@/blocks/Team/Component'
import { GalleryBlock } from '@/blocks/Gallery/Component'
import { ServicesComponent } from '@/blocks/Services/Component'
import { PropertyListingsComponent } from '@/blocks/PropertyListings/Component'
import { AnimateBlock } from '@/components/AnimateBlock'

// New Professional Blocks
import { AdvancedHeroComponent } from '@/blocks/AdvancedHero/Component'
import { GridBlockComponent } from '@/blocks/Grid/Component'
import { ImageTextComponent } from '@/blocks/ImageText/Component'
import { CardGridComponent } from '@/blocks/CardGrid/Component'

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  hero: HeroBlock,
  features: FeaturesBlock,
  marquee: MarqueeBlock,
  pricing: PricingBlock,
  accordion: AccordionBlock,
  statement: StatementComponent,
  steps: StepsComponent,
  bento: BentoComponent,
  statistics: StatisticsComponent,
  testimonials: TestimonialsBlock,
  team: TeamBlock,
  gallery: GalleryBlock,
  services: ServicesComponent,
  propertyListings: PropertyListingsComponent,
  // New professional blocks
  advancedHero: AdvancedHeroComponent,
  grid: GridBlockComponent,
  imageText: ImageTextComponent,
  cardGrid: CardGridComponent,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div className="my-4" key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <AnimateBlock animation={(block as any).animation} className={(block as any).blockType}>
                    <Block {...block} disableInnerContainer />
                  </AnimateBlock>
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
