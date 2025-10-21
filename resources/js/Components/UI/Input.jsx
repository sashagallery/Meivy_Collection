import React from 'react';

/**
 * Input Component
 * Reusable input field dengan label dan error message
 */
export default function Input({ 
    label, 
    type = 'text', 
    error, 
    className = '',
    required = false,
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
            <input
                type={type}
                className={`w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition ${
                    error ? 'border-red-400' : ''
                } ${className}`}
                {...props}
            />
            {error && (
                <p className="text-red-500 text-sm mt-1">{error}</p>
            )}
        </div>
    );
}