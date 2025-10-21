import React, { useState } from 'react';
import { Link } from '@inertiajs/react';

/**
 * Navbar Component
 * Navigation bar dengan logo, menu, dan desain feminin
 * Responsive: hamburger menu untuk mobile
 */
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    {/* Logo & Brand */}
                    <Link href="/" className="flex flex-col">
                        <h1 className="text-2xl md:text-3xl font-dancing text-pink-400">
                            Meivy Collection ✿
                        </h1>
                        <p className="text-xs text-gray-500 italic">
                            Find your next outfit inspiration ♡
                        </p>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link 
                            href="/" 
                            className="text-gray-700 hover:text-pink-400 transition font-medium"
                        >
                            Home
                        </Link>
                        <Link 
                            href="/outfits" 
                            className="text-gray-700 hover:text-pink-400 transition font-medium"
                        >
                            Gallery
                        </Link>
                        <Link 
                            href="/outfits/create" 
                            className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-6 py-2 rounded-full hover:shadow-lg transition font-medium"
                        >
                            Upload Outfit
                        </Link>
                        <Link 
                            href="/favorites" 
                            className="text-gray-700 hover:text-pink-400 transition font-medium flex items-center gap-2"
                        >
                            <span>♡</span> Favorites
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button 
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-gray-700 hover:text-pink-400 focus:outline-none"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                {isOpen && (
                    <div className="md:hidden pb-4 space-y-3">
                        <Link 
                            href="/" 
                            className="block text-gray-700 hover:text-pink-400 transition py-2"
                        >
                            Home
                        </Link>
                        <Link 
                            href="/outfits" 
                            className="block text-gray-700 hover:text-pink-400 transition py-2"
                        >
                            Gallery
                        </Link>
                        <Link 
                            href="/outfits/create" 
                            className="block bg-gradient-to-r from-pink-400 to-purple-400 text-white px-6 py-2 rounded-full text-center"
                        >
                            Upload Outfit
                        </Link>
                        <Link 
                            href="/favorites" 
                            className="block text-gray-700 hover:text-pink-400 transition py-2"
                        >
                            ♡ Favorites
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}