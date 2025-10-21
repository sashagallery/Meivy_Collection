import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';

/**
 * OutfitCard Component
 * Card untuk menampilkan outfit dalam grid gallery
 * Dengan hover effect, color palette, hashtag rapi, dan teks "Press for details"
 */
export default function OutfitCard({ outfit }) {
    const [isFavorite, setIsFavorite] = useState(outfit.favorite);
    const [isHovered, setIsHovered] = useState(false);

    // Handle toggle favorite
    const handleToggleFavorite = (e) => {
        e.preventDefault();
        e.stopPropagation();

        router.post(`/outfits/${outfit.id}/toggle-favorite`, {}, {
            preserveScroll: true,
            onSuccess: () => {
                setIsFavorite(!isFavorite);
            }
        });
    };

    return (
        <Link
            href={`/outfits/${outfit.id}`}
            className="group block"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white">
                {/* Image */}
                <div className="aspect-[3/4] overflow-hidden">
                    <img
                        src={outfit.image_url || `/storage/${outfit.image}`}
                        alt={outfit.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                </div>

                {/* Overlay on Hover */}
                <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent transition-opacity duration-300 ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white flex flex-col gap-2">
                        {/* Outfit Title */}
                        <h3 className="font-semibold text-lg line-clamp-2">{outfit.title}</h3>

                        {/* Color Palette */}
                        {outfit.dominant_colors && outfit.dominant_colors.length > 0 && (
                            <div className="flex gap-2 mb-1">
                                {outfit.dominant_colors.slice(0, 3).map((color, index) => (
                                    <div
                                        key={index}
                                        className="w-5 h-5 rounded-full border border-white/60 shadow-md"
                                        style={{ backgroundColor: color }}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Hashtags */}
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 bg-purple-400/80 rounded-full text-sm font-medium">
                                #{outfit.season || 'Winter'}
                            </span>
                            <span className="px-3 py-1 bg-pink-400/80 rounded-full text-sm font-medium">
                                #{outfit.theme || 'Chic'}
                            </span>
                        </div>

                        {/* Press for details */}
                        <p
                            className={`text-xs italic text-white/80 mt-1 transition-opacity duration-300 ${
                                isHovered ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            Press for details
                        </p>
                    </div>
                </div>

                {/* Favorite Button */}
                <button
                    onClick={handleToggleFavorite}
                    className="absolute top-3 right-3 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all hover:scale-110"
                >
                    <svg
                        className={`w-6 h-6 ${isFavorite ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`}
                        fill={isFavorite ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                    </svg>
                </button>
            </div>
        </Link>
    );
}
