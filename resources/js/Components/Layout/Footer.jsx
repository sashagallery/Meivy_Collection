import React from 'react';

/**
 * Footer Component
 * Footer dengan quote inspiratif dan copyright
 * Warna lilac sesuai tema website
 */
export default function Footer() {
    return (
        <footer className="bg-purple-100/50 mt-16">
            <div className="container mx-auto px-4 py-12">
                {/* Motivational Quote */}
                <div className="text-center mb-8">
                    <p className="text-gray-600 italic text-lg font-light">
                        "Style is a way to say who you are — without having to speak."
                    </p>
                </div>

                {/* Divider */}
                <div className="border-t border-purple-200 my-8"></div>

                {/* Copyright */}
                <div className="text-center text-gray-500 text-sm">
                    <p>© 2025 Meivy Collection – Lookbook Gallery</p>
                    <p className="mt-2">Curated with love ♡</p>
                </div>

                {/* Social Links */}
                <div className="flex justify-center space-x-6 mt-6">
                    <a href="#" className="text-pink-400 hover:text-pink-500 transition">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/>
                        </svg>
                    </a>
                    <a href="#" className="text-pink-400 hover:text-pink-500 transition">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                        </svg>
                    </a>
                </div>
            </div>
        </footer>
    );
}
