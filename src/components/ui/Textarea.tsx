import { cn } from '@/lib/utils'
import { forwardRef, useId, type TextareaHTMLAttributes } from 'react'
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> { label?: string; error?: string }
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, rows = 4, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    return (
      <div className="field">
        {label && <label htmlFor={inputId} className="field-label">{label}</label>}
        <textarea ref={ref} id={inputId} rows={rows} aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn('field-control resize-y leading-relaxed', className)} {...props} />
        {error && <p id={`${inputId}-error`} className="field-error" role="alert">{error}</p>}
      </div>
    )
  },
)
Textarea.displayName = 'Textarea'
