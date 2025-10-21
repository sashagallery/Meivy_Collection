import React from 'react';
import { Link } from '@inertiajs/react';

/**
 * Button Component
 * Reusable button dengan berbagai variant
 */
export default function Button({ 
    children, 
    type = 'button', 
    variant = 'primary',
    href,
    className = '',
    ...props 
}) {
    const baseStyles = 'px-6 py-3 rounded-full font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variants = {
        primary: 'bg-gradient-to-r from-pink-400 to-purple-400 text-white hover:shadow-lg hover:scale-105',
        secondary: 'bg-white text-gray-700 border-2 border-gray-300 hover:border-pink-400 hover:text-pink-400',
        danger: 'bg-red-500 text-white hover:bg-red-600 hover:shadow-lg',
        ghost: 'text-gray-700 hover:text-pink-400 hover:bg-pink-50',
    };

    const classes = `${baseStyles} ${variants[variant]} ${className}`;

    // Jika ada href, render sebagai Link
    if (href) {
        return (
            <Link href={href} className={classes} {...props}>
                {children}
            </Link>
        );
    }

    // Jika tidak, render sebagai button
    return (
        <button type={type} className={classes} {...props}>
            {children}
        </button>
    );
}
