import { Block } from 'payload'

export const Services: Block = {
  slug: 'services',
  interfaceName: 'ServicesBlock',
  labels: {
    singular: 'Services Block',
    plural: 'Services Blocks',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Block Title',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
    },
    {
      name: 'services',
      type: 'array',
      required: true,
      label: 'Services',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Service Title',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Service Description',
        },
        {
          name: 'iconType',
          type: 'radio',
          defaultValue: 'icon',
          options: [
            { label: 'Icon Library', value: 'icon' },
            { label: 'Upload Image', value: 'upload' },
          ],
          admin: {
            layout: 'horizontal',
          },
        },
        {
          name: 'iconName',
          type: 'text',
          label: 'Icon',
          admin: {
            condition: (_, siblingData) => siblingData.iconType === 'icon',
            components: {
              Field: '@/components/ColorPicker/IconPicker#IconPickerField'
            }
          }
        },
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
          label: 'Icon Image',
          admin: {
            condition: (_, siblingData) => siblingData.iconType === 'upload',
          }
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Service Image',
        },
        {
          name: 'link',
          type: 'group',
          label: 'Link',
          fields: [
            {
              name: 'url',
              type: 'text',
              label: 'URL',
            },
            {
              name: 'label',
              type: 'text',
              label: 'Link Label',
            },
          ],
        },
      ],
    },
    {
      name: 'style',
      type: 'select',
      label: 'Layout Style',
      options: [
        { label: 'Grid Cards', value: 'grid' },
        { label: 'List View', value: 'list' },
        { label: 'Carousel', value: 'carousel' },
        { label: 'Bento Grid', value: 'bento' },
      ],
      defaultValue: 'grid',
    },
  ],
}
