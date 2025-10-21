import React from 'react';
import MainLayout from '../../Components/Layout/MainLayout';
import OutfitGrid from '../../Components/Outfit/OutfitGrid';
import { Link } from '@inertiajs/react';

/**
 * Favorites Page
 * Menampilkan semua outfit yang ditandai sebagai favorite
 */
export default function Favorites({ outfits }) {
    return (
        <MainLayout>
            {/* Page Header */}
            <div className="text-center mb-12">
                <div className="text-6xl mb-4">♡</div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                    Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Favorites</span>
                </h1>
                <p className="text-gray-600 text-lg">
                    All your beloved outfit inspirations in one place
                </p>
            </div>

            {/* Empty State */}
            {outfits.data.length === 0 ? (
                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-12 text-center">
                    <div className="text-8xl mb-6">💔</div>
                    <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                        No favorites yet
                    </h3>
                    <p className="text-gray-600 mb-8">
                        Start adding your favorite outfits by clicking the heart icon on any outfit!
                    </p>
                    <Link
                        href="/outfits"
                        className="inline-block bg-gradient-to-r from-pink-400 to-purple-400 text-white px-8 py-3 rounded-full hover:shadow-lg transition font-medium"
                    >
                        Browse Gallery ✨
                    </Link>
                </div>
            ) : (
                <>
                    {/* Results Info */}
                    <div className="flex justify-between items-center mb-6">
                        <p className="text-gray-600">
                            You have <span className="font-semibold text-pink-500">{outfits.total}</span> favorite outfit{outfits.total !== 1 ? 's' : ''}
                        </p>
                        <Link
                            href="/outfits"
                            className="text-pink-500 hover:text-pink-600 transition font-medium"
                        >
                            ← Back to Gallery
                        </Link>
                    </div>

                    {/* Outfit Grid */}
                    <OutfitGrid outfits={outfits.data} />

                    {/* Pagination */}
                    {outfits.last_page > 1 && (
                        <div className="mt-12 flex justify-center">
                            <div className="flex gap-2">
                                {/* Previous Button */}
                                {outfits.prev_page_url && (
                                    <Link
                                        href={outfits.prev_page_url}
                                        className="px-4 py-2 bg-white border-2 border-gray-300 rounded-lg hover:border-pink-400 hover:text-pink-400 transition"
                                    >
                                        ← Previous
                                    </Link>
                                )}

                                {/* Page Numbers */}
                                {Array.from({ length: outfits.last_page }, (_, i) => i + 1).map((page) => (
                                    <Link
                                        key={page}
                                        href={`/favorites?page=${page}`}
                                        className={`px-4 py-2 rounded-lg transition ${
                                            page === outfits.current_page
                                                ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white'
                                                : 'bg-white border-2 border-gray-300 hover:border-pink-400 hover:text-pink-400'
                                        }`}
                                    >
                                        {page}
                                    </Link>
                                ))}

                                {/* Next Button */}
                                {outfits.next_page_url && (
                                    <Link
                                        href={outfits.next_page_url}
                                        className="px-4 py-2 bg-white border-2 border-gray-300 rounded-lg hover:border-pink-400 hover:text-pink-400 transition"
                                    >
                                        Next →
                                    </Link>
                                )}
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Inspirational Quote Section */}
            <div className="mt-16 bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-12 text-center">
                <p className="text-2xl text-gray-700 italic font-light mb-4">
                    "Fashion is about dressing according to what's fashionable."
                </p>
                <p className="text-lg text-gray-600">
                    "Style is more about being yourself." ✨
                </p>
            </div>
        </MainLayout>
    );
}