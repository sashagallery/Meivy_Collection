import React from 'react';
import { Link } from '@inertiajs/react';
import MainLayout from '../Components/Layout/MainLayout';

/**
 * Welcome Page (Landing Page)
 * Halaman utama dengan hero section dan design soft pink-lilac gradient
 */
export default function Welcome() {
    return (
        <MainLayout>
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-3xl mb-16">
                <div className="bg-gradient-to-br from-pink-200 via-purple-200 to-pink-100 py-20 md:py-32 px-8 text-center">
                    {/* Decorative Elements */}
                    <div className="absolute top-10 left-10 w-20 h-20 bg-pink-300/30 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-300/30 rounded-full blur-3xl"></div>
                    
                    <div className="relative z-10">
                        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
                            Explore endless outfit<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                                inspirations
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                            From cozy soft girl looks to elegant night vibes — discover your perfect style
                        </p>
                        <Link
                            href="/outfits"
                            className="inline-block bg-gradient-to-r from-pink-400 to-purple-400 text-white px-8 py-4 rounded-full text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-300"
                        >
                            Start Exploring ✨
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="mb-16">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
                    Why Meivy Collection? 💕
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Feature 1 */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
                        <div className="text-5xl mb-4">🌸</div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">
                            Curated Collections
                        </h3>
                        <p className="text-gray-600">
                            Handpicked outfit inspirations from various styles and trends
                        </p>
                    </div>

                    {/* Feature 2 */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
                        <div className="text-5xl mb-4">🎨</div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">
                            Color Palettes
                        </h3>
                        <p className="text-gray-600">
                            Find outfits by your favorite colors and mood tones
                        </p>
                    </div>

                    {/* Feature 3 */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
                        <div className="text-5xl mb-4">♡</div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">
                            Save Favorites
                        </h3>
                        <p className="text-gray-600">
                            Create your personal lookbook with favorite outfits
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-3xl p-12 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    Ready to find your style? 👗
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                    Join our fashion community and discover endless inspiration
                </p>
                <Link
                    href="/outfits/create"
                    className="inline-block bg-gradient-to-r from-pink-400 to-purple-400 text-white px-8 py-4 rounded-full text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                    Upload Your Outfit ✨
                </Link>
            </section>
        </MainLayout>
    );
}