import React from "react";

interface ISelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: {
    value: string;
    label: string;
  }[];
}

const Select = React.forwardRef<HTMLSelectElement, ISelectProps>(
  ({ label, error, options, className = "", ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
            {label}
          </label>
        )}

        <select
          ref={ref}
          className={`
            w-full
            rounded-xl
            border
            px-4
            py-3
            bg-white dark:bg-gray-800/90
            text-gray-800 dark:text-gray-100
            shadow-sm
            outline-none
            transition-all
            duration-200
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
        >
          <option value="">Select an option</option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100"
            >
              {option.label}
            </option>
          ))}
        </select>

        {error && (
          <p className="text-sm text-red-500 font-medium">{error}</p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

export default Select;
