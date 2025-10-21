import React from 'react';

/**
 * Select Component
 * Reusable select dropdown dengan label dan error message
 */
export default function Select({ 
    label, 
    options = [], 
    error, 
    className = '',
    required = false,
    placeholder = 'Select an option',
    ...props 
}) {
    return (
        <div className="mb-4">
            {label && (
                <label className="block text-gray-700 font-medium mb-2">
                    {label}
                    {required && <span className="text-pink-500 ml-1">*</span>}
                </label>
            )}
            <select
                className={`w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition appearance-none bg-white ${
                    error ? 'border-red-400' : ''
                } ${className}`}
                {...props}
            >
                <option value="">{placeholder}</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && (
                <p className="text-red-500 text-sm mt-1">{error}</p>
            )}
        </div>
    );
}