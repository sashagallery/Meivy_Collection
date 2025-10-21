import React, { useState } from 'react';
import MainLayout from '../../Components/Layout/MainLayout';
import Button from '../../Components/UI/Button';
import { router, Link } from '@inertiajs/react';

/**
 * Show Page - Detail Outfit
 * Menampilkan foto besar, info lengkap, dan action buttons
 * + Fitur klik gambar untuk tampilkan pop-up fullscreen
 */
export default function Show({ outfit }) {
    const [isFavorite, setIsFavorite] = useState(outfit.favorite);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showImageModal, setShowImageModal] = useState(false); // pop-up gambar

    // Handle toggle favorite
    const handleToggleFavorite = () => {
        router.post(`/outfits/${outfit.id}/toggle-favorite`, {}, {
            preserveScroll: true,
            onSuccess: () => {
                setIsFavorite(!isFavorite);
            }
        });
    };

    // Handle delete
    const handleDelete = () => {
        router.delete(`/outfits/${outfit.id}`, {
            onSuccess: () => {
                // Redirect otomatis
            }
        });
    };

    return (
        <MainLayout>
            {/* Back Button */}
            <Link
                href="/outfits"
                className="inline-flex items-center gap-2 text-gray-600 hover:text-pink-500 transition mb-6"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Gallery
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Image Section */}
                <div className="relative">
                    <div className="sticky top-24">
                        <img
                            src={outfit.image_url || `/storage/${outfit.image}`}
                            alt={outfit.title}
                            className="w-full rounded-2xl shadow-2xl object-cover cursor-pointer hover:opacity-90 transition"
                            style={{ maxHeight: '80vh' }}
                            onClick={() => setShowImageModal(true)}
                        />
                        
                        {/* Favorite Badge */}
                        {isFavorite && (
                            <div className="absolute top-4 right-4 bg-pink-500 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                                Favorite
                            </div>
                        )}
                    </div>
                </div>

                {/* Info Section */}
                <div className="space-y-6">
                    {/* Title */}
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800 mb-4">
                            {outfit.title}
                        </h1>
                        <div className="flex gap-3">
                            <span className="px-4 py-2 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full font-medium">
                                #{outfit.theme}
                            </span>
                            <span className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full font-medium">
                                {outfit.season}
                            </span>
                        </div>
                    </div>

                    {/* Description */}
                    {outfit.description && (
                        <div className="bg-pink-50 rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                About this outfit
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                {outfit.description}
                            </p>
                        </div>
                    )}

                    {/* Dominant Colors */}
                    {outfit.dominant_colors && outfit.dominant_colors.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-3">
                                Dominant Colors
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {outfit.dominant_colors.map((color, index) => (
                                    <div key={index} className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-md">
                                        <div
                                            className="w-8 h-8 rounded-full border-2 border-gray-200"
                                            style={{ backgroundColor: color }}
                                        />
                                        <span className="text-sm font-medium text-gray-700">{color}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Metadata */}
                    <div className="bg-purple-50 rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-3">
                            Details
                        </h3>
                        <div className="space-y-2 text-gray-700">
                            <p>
                                <span className="font-medium">Added:</span>{' '}
                                {new Date(outfit.created_at).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </p>
                            <p>
                                <span className="font-medium">Last updated:</span>{' '}
                                {new Date(outfit.updated_at).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                        {/* Favorite Button */}
                        <button
                            onClick={handleToggleFavorite}
                            className={`w-full py-4 rounded-xl font-medium transition-all ${
                                isFavorite
                                    ? 'bg-pink-500 text-white hover:bg-pink-600'
                                    : 'bg-white border-2 border-pink-400 text-pink-400 hover:bg-pink-50'
                            }`}
                        >
                            {isFavorite ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
                        </button>

                        {/* Edit & Delete Buttons */}
                        <div className="grid grid-cols-2 gap-3">
                            <Button
                                href={`/outfits/${outfit.id}/edit`}
                                variant="secondary"
                                className="w-full"
                            >
                                ✏️ Edit
                            </Button>
                            <Button
                                type="button"
                                variant="danger"
                                onClick={() => setShowDeleteModal(true)}
                                className="w-full"
                            >
                                🗑️ Delete
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">
                            Delete Outfit?
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete "{outfit.title}"? This action cannot be undone.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={handleDelete}
                                className="flex-1 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition font-medium"
                            >
                                Yes, Delete
                            </button>
                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition font-medium"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Image Fullscreen Modal */}
            {showImageModal && (
                <div
                    className="fixed inset-0 bg-black/80 flex items-center justify-center z-[60] p-4 animate-fadeIn"
                    onClick={() => setShowImageModal(false)}
                >
                    <img
                        src={outfit.image_url || `/storage/${outfit.image}`}
                        alt={outfit.title}
                        className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl border-4 border-white object-contain"
                        onClick={(e) => e.stopPropagation()}
                    />
                    <button
                        className="absolute top-6 right-6 text-white text-3xl hover:text-pink-400 transition"
                        onClick={() => setShowImageModal(false)}
                    >
                        ✕
                    </button>
                </div>
            )}
        </MainLayout>
    );
}
