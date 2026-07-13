import React, { forwardRef, InputHTMLAttributes } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, helperText, type = 'text', id, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label htmlFor={id} className="text-xs font-semibold text-on-surface-variant">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          id={id}
          className={`w-full px-3 py-2 text-sm bg-surface-lowest border rounded-lg transition-all outline-none 
            ${error ? 'border-error focus:ring-1 focus:ring-error' : 'border-outline-variant focus:border-primary-container focus:ring-1 focus:ring-primary-container'} 
            ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-error font-medium">{error}</span>}
        {!error && helperText && <span className="text-xs text-on-surface-variant/70">{helperText}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
