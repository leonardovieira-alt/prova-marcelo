import type { ReactNode } from 'react'

interface FormFieldProps {
  id: string
  label: string
  erro?: string
  children: ReactNode
}

export default function FormField({ id, label, erro, children }: FormFieldProps) {
  return (
    <div className={erro ? 'field field--erro' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {children}
      {erro && (
        <span className="field__erro" role="alert">
          {erro}
        </span>
      )}
    </div>
  )
}
