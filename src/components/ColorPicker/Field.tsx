'use client'

import React, { useState } from 'react'
import { useField } from '@payloadcms/ui'

type Props = {
  path: string
  label: string
  required?: boolean
}

export const ColorPickerField: React.FC<Props> = ({ path, label, required }) => {
  const { value, setValue } = useField<string>({ path })
  const [color, setColor] = useState(value || '#000000')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value
    setColor(newVal)
    setValue(newVal)
  }

  return (
    <div className="field-type text">
      <label className="field-label">
        {label}
        {required && <span className="required">*</span>}
      </label>
      <div className="flex items-center gap-4">
          <input 
            type="color" 
            value={color} 
            onChange={handleChange} 
            className="w-12 h-12 p-1 rounded cursor-pointer border border-border bg-card"
          />
          <input 
            type="text" 
            value={color} 
            onChange={(e) => {
                setColor(e.target.value)
                setValue(e.target.value)
            }}
            className="field-input w-32 p-2 border border-border rounded" 
          />
      </div>
    </div>
  )
}
