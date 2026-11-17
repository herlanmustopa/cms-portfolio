import { cn } from '@/lib/utils'
import { forwardRef, useId, type InputHTMLAttributes } from 'react'
interface InputProps extends InputHTMLAttributes<HTMLInputElement> { label?: string; error?: string }
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    return (
      <div className="field">
        {label && <label htmlFor={inputId} className="field-label">{label}</label>}
        <input ref={ref} id={inputId} aria-invalid={!!error} aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn('field-control', className)} {...props} />
        {error && <p id={`${inputId}-error`} className="field-error" role="alert">{error}</p>}
      </div>
    )
  },
)
Input.displayName = 'Input'
