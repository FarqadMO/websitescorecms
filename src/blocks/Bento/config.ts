import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const Bento: Block = {
  slug: 'bento',
  interfaceName: 'BentoBlock',
  fields: [
    {
      name: 'cards',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'content',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [
                ...rootFeatures,
                HeadingFeature({ enabledHeadingSizes: ['h3', 'h4'] }),
                FixedToolbarFeature(),
                InlineToolbarFeature(),
              ]
            },
          }),
        },
        {
            name: 'links',
             type: 'array',
             fields: [
                  // We can add simple link structure here or reuse linkGroup but keep it simple
                  {
                      name: 'url',
                      type: 'text',
                  },
                  {
                      name: 'label',
                      type: 'text',
                  }
             ]
        },
        {
            name: 'media',
            type: 'upload',
            relationTo: 'media',
        },
        {
            name: 'size',
            type: 'select',
            defaultValue: 'standard',
            options: [
                { label: 'Standard (1x1)', value: 'standard' },
                { label: 'Wide (2x1)', value: 'wide' },
                { label: 'Tall (1x2)', value: 'tall' },
                { label: 'Big (2x2)', value: 'big' },
            ]
        }
      ],
    },
  ],
}
