import type { Field } from 'payload'

export const animationFields: Field = {
  name: 'animation',
  label: 'Animation Settings',
  type: 'group',
  admin: {
    accordion: {
        label: 'Animation',
        startCollapsed: true,
    }
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      label: 'Type',
      defaultValue: 'none',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Fade In', value: 'fadeIn' },
        { label: 'Fade Up', value: 'fadeUp' },
        { label: 'Fade Down', value: 'fadeDown' },
        { label: 'Fade Left', value: 'fadeLeft' },
        { label: 'Fade Right', value: 'fadeRight' },
        { label: 'Zoom In', value: 'zoomIn' },
      ],
    },
    {
      type: 'row',
      fields: [
          {
            name: 'duration',
            type: 'number',
            label: 'Duration (sec)',
            defaultValue: 0.5,
            min: 0,
            max: 5,
            admin: {
                width: '50%',
            }
          },
          {
            name: 'delay',
            type: 'number',
            label: 'Delay (sec)',
            defaultValue: 0,
            min: 0,
            max: 5,
             admin: {
                width: '50%',
            }
          },
      ],
    },
  ],
}
