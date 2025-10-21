import React from 'react';
import MainLayout from '../../Components/Layout/MainLayout';
import OutfitGrid from '../../Components/Outfit/OutfitGrid';
import FilterBar from '../../Components/Outfit/FilterBar';
import { Link } from '@inertiajs/react';

/**
 * Index Page - Outfit Gallery
 * Menampilkan grid outfit dengan filter dan pagination
 */
export default function Index({ outfits, filters }) {
    return (
        <MainLayout>
            {/* Page Header */}
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                    Outfit <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Gallery</span>
                </h1>
                <p className="text-gray-600 text-lg">
                    Discover your next favorite look ✨
                </p>
            </div>

            {/* Filter Bar */}
            <FilterBar filters={filters} />

            {/* Results Info */}
            <div className="flex justify-between items-center mb-6">
                <p className="text-gray-600">
                    Showing <span className="font-semibold text-pink-500">{outfits.data.length}</span> of{' '}
                    <span className="font-semibold text-pink-500">{outfits.total}</span> outfits
                </p>
                <Link
                    href="/outfits/create"
                    className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-6 py-2 rounded-full hover:shadow-lg transition font-medium"
                >
                    + Add New Outfit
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
                                href={`/outfits?page=${page}`}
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
        </MainLayout>
    );
}