
import React from 'react';
import { useTheme } from "../Contexts/themes";

const Input = ({
  label,
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  options = [],
  className = '',
  autoFocus = false,
  icon,
}) => {
  const { darkMode } = useTheme();

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className={`block text-sm font-medium mb-1 ${
            darkMode ? 'text-white' : 'text-gray-700'
          }`}
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}
        {type === 'select' ? (
          <select
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            disabled={disabled}
            required={required}
            className={`w-full px-3 py-2 rounded border ${
              darkMode
                ? 'bg-black border-white text-white'
                : 'bg-white border-gray-300 text-black'
            } focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              icon ? 'pl-10' : ''
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {options.map((option, index) => (
              <option key={index} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            autoFocus={autoFocus}
            className={`w-full px-3 py-2 rounded border ${
              darkMode
                ? 'bg-black border-white text-white'
                : 'bg-white border-gray-300 text-black'
            } focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              icon ? 'pl-10' : ''
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          />
        )}
      </div>
    </div>
  );
};

export default Input;
