import React from "react";

interface IInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, IInputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
            {label}
          </label>
        )}

        <input
          ref={ref}
          className={`
            w-full
            rounded-xl
            border
            px-4
            py-3
            text-gray-800 dark:text-gray-100
            bg-white dark:bg-gray-800/90
            shadow-sm
            outline-none
            transition-all
            duration-200
            placeholder:text-gray-400 dark:placeholder:text-gray-500
            focus:border-green-600 dark:focus:border-emerald-500
            focus:ring-4
            focus:ring-green-100 dark:focus:ring-emerald-950/40
            ${error
              ? "border-red-500 focus:border-red-500 focus:ring-red-100"
              : "border-gray-300 dark:border-gray-700"
            }
            ${className}
          `}
          {...props}
        />

        {error && (
          <p className="text-sm text-red-500 font-medium">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
