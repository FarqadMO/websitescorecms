import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { FormBlock } from '../../blocks/Form/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { Hero as HeroBlock } from '../../blocks/Hero/config'
import { Features } from '../../blocks/Features/config'
import { Marquee } from '../../blocks/Marquee/config'
import { Pricing } from '../../blocks/Pricing/config'
import { Accordion } from '../../blocks/Accordion/config'
import { Statement } from '../../blocks/Statement/config'
import { Steps } from '../../blocks/Steps/config'
import { Bento } from '../../blocks/Bento/config'
import { Statistics } from '../../blocks/Statistics/config'
import { Testimonials } from '../../blocks/Testimonials/config'
import { Team } from '../../blocks/Team/config'
import { Gallery } from '../../blocks/Gallery/config'
import { Services } from '../../blocks/Services/config'
import { PropertyListings } from '../../blocks/PropertyListings/config'
import { animationFields } from '@/fields/animationFields'
// Professional Visual Builder Blocks
import { AdvancedHero } from '../../blocks/AdvancedHero/config'
import { GridBlock } from '../../blocks/Grid/config'
import { ImageTextBlock } from '../../blocks/ImageText/config'
import { CardGridBlock } from '../../blocks/CardGrid/config'
import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [
                // Professional Visual Builder Blocks (Priority)
                AdvancedHero,
                GridBlock,
                ImageTextBlock,
                CardGridBlock,
                // Standard Blocks
                CallToAction,
                Content,
                MediaBlock,
                Archive,
                FormBlock,
                HeroBlock,
                Features,
                Marquee,
                Pricing,
                Accordion,
                Statement,
                Steps,
                Bento,
                Statistics,
                Testimonials,
                Team,
                Gallery,
                Services,
                PropertyListings
              ].map((block) => {
                const hasAnimation = block.fields?.some((field) => 'name' in field && field.name === 'animation')

                if (hasAnimation) {
                  return block
                }

                return {
                  ...block,
                  fields: [...(block.fields || []), animationFields],
                }
              }),
              required: true,
              localized: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
