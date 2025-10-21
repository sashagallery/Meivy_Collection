import React from 'react';
import OutfitCard from './OutfitCard';

/**
 * OutfitGrid Component
 * Grid layout untuk menampilkan koleksi outfit
 * Responsive: 3 kolom desktop, 2 tablet, 1 mobile
 */
export default function OutfitGrid({ outfits }) {
    if (!outfits || outfits.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="text-6xl mb-4">🎀</div>
                <h3 className="text-2xl font-medium text-gray-600 mb-2">
                    No outfits found
                </h3>
                <p className="text-gray-500">
                    Try adjusting your filters or create a new outfit!
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {outfits.map((outfit) => (
                <OutfitCard key={outfit.id} outfit={outfit} />
            ))}
        </div>
    );
}