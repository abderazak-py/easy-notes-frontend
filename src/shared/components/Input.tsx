import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className, ...props }, ref) => {
    return (
      <div className="input-group">
        {label && <label className="label">{label}</label>}
        <input
          ref={ref}
          className={`input ${error ? 'is-error' : ''} ${className || ''}`}
          {...props}
        />
        {error && <span className="field-error">{error}</span>}
        {hint && !error && <span className="field-hint">{hint}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
