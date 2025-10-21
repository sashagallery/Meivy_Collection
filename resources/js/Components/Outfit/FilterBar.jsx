import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';

/**
 * FilterBar Component
 * Filter bar untuk search dan filter outfit berdasarkan theme & season
 */
export default function FilterBar({ filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [theme, setTheme] = useState(filters.theme || '');
    const [season, setSeason] = useState(filters.season || '');

    const themes = [
        { value: '', label: 'All Themes' },
        { value: 'Soft Girl', label: 'Soft Girl' },
        { value: 'Minimal', label: 'Minimal' },
        { value: 'Street', label: 'Street' },
        { value: 'Chic', label: 'Chic' },
        { value: 'Elegant', label: 'Elegant' },
        { value: 'Cozy', label: 'Cozy' },
        { value: 'Streetwear', label: 'Streetwear' },
    ];

    const seasons = [
        { value: '', label: 'All Seasons' },
        { value: 'Spring', label: 'Spring' },
        { value: 'Summer', label: 'Summer' },
        { value: 'Autumn', label: 'Autumn' },
        { value: 'Winter', label: 'Winter' },
        { value: 'Daily', label: 'Daily' },
    ];

    // Handle filter submit
// Handle filter submit
const handleFilter = (e) => {
    e.preventDefault();
    router.get('/outfits', {
        search,
        theme,
        season,
    }, {
        preserveState: true,
        preserveScroll: true,
        only: ['outfits'], // Hanya reload data outfits
    });
};

    // Handle reset filter
    const handleReset = () => {
        setSearch('');
        setTheme('');
        setSeason('');
        router.get('/outfits', {}, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    

    return (
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6 mb-8">
            <form onSubmit={handleFilter}>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Search Bar */}
                    <div className="md:col-span-2">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search outfit name or mood... 💭"
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition"
                        />
                    </div>

                    {/* Theme Filter */}
                    <div>
                        <select
                            value={theme}
                            onChange={(e) => setTheme(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition appearance-none bg-white"
                        >
                            {themes.map((t) => (
                                <option key={t.value} value={t.value}>
                                    {t.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Season Filter */}
                    <div>
                        <select
                            value={season}
                            onChange={(e) => setSeason(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition appearance-none bg-white"
                        >
                            {seasons.map((s) => (
                                <option key={s.value} value={s.value}>
                                    {s.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-4">
                    <button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-pink-400 to-purple-400 text-white px-6 py-3 rounded-lg hover:shadow-lg transition font-medium"
                    >
                        Apply Filter 💕
                    </button>
                    <button
                        type="button"
                        onClick={handleReset}
                        className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-pink-400 hover:text-pink-400 transition font-medium"
                    >
                        Reset
                    </button>
                </div>
            </form>
        </div>
    );
}