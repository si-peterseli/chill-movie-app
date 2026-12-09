import { useState } from 'react';

export default function FormField({
  label,
  id,
  type = 'text',
  className = '',
  passwordToggle = false,
  error,
  ...inputProps
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password' && passwordToggle;
  const inputType = isPassword && showPassword ? 'text' : type;
  const errorId = `${id}-error`;

  return (
    <div className={`flex flex-col gap-[6px] max-sm:w-full ${className}`}>
      <label
        htmlFor={id}
        className="text-body-large-medium text-white max-sm:text-caption-2-medium"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={inputType}
          className={`py-[14px] px-[20px] max-sm:py-2 max-sm:px-3 w-[449px] max-sm:w-full rounded-full border ${
            error ? 'border-red-400' : 'border-[var(--color-outline-border)]'
          } ${
            isPassword ? 'pr-[52px] max-sm:pr-9' : ''
          } text-body-medium-regular max-sm:text-[9.24px] text-white placeholder:text-text-light-secondary`}
          {...inputProps}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={inputProps.disabled}
            aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
            aria-pressed={showPassword}
            className="absolute right-[20px] top-1/2 -translate-y-1/2 text-text-light-disabled text-xl max-sm:text-xs cursor-pointer"
          >
            <i
              className={`ri-${showPassword ? 'eye-line' : 'eye-off-line'}`}
              aria-hidden="true"
            ></i>
          </button>
        )}
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="pl-5 max-sm:pl-3 text-body-small-medium max-sm:text-caption-2-medium text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}