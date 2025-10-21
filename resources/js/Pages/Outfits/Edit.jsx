import React, { useState, useEffect } from 'react';
import MainLayout from '../../Components/Layout/MainLayout';
import Input from '../../Components/UI/Input';
import Select from '../../Components/UI/Select';
import ColorPicker from '../../Components/UI/ColorPicker';
import Button from '../../Components/UI/Button';
import { useForm, Link } from '@inertiajs/react';

/**
 * Edit Page - Form untuk edit outfit
 * Pre-filled dengan data existing outfit
 */
export default function Edit({ outfit }) {
    const [imagePreview, setImagePreview] = useState(
        outfit.image_url || `/storage/${outfit.image}`
    );
    const [isNewImage, setIsNewImage] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        title: outfit.title || '',
        description: outfit.description || '',
        theme: outfit.theme || '',
        season: outfit.season || '',
        dominant_colors: outfit.dominant_colors || [],
        image: null,
        favorite: outfit.favorite || false,
        _method: 'PUT', // Laravel method spoofing untuk PUT request
    });

    const themes = [
        { value: 'Soft Girl', label: 'Soft Girl' },
        { value: 'Minimal', label: 'Minimal' },
        { value: 'Street', label: 'Street' },
        { value: 'Chic', label: 'Chic' },
        { value: 'Elegant', label: 'Elegant' },
        { value: 'Cozy', label: 'Cozy' },
        { value: 'Streetwear', label: 'Streetwear' },
    ];

    const seasons = [
        { value: 'Spring', label: 'Spring 🌸' },
        { value: 'Summer', label: 'Summer ☀️' },
        { value: 'Autumn', label: 'Autumn 🍂' },
        { value: 'Winter', label: 'Winter ❄️' },
        { value: 'Daily', label: 'Daily 📅' },
    ];

    // Handle image upload
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('image', file);
            setIsNewImage(true);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();
        post(`/outfits/${outfit.id}`, {
            forceFormData: true,
        });
    };

    return (
        <MainLayout>
            <div className="max-w-4xl mx-auto">
                {/* Back Button */}
                <Link
                    href={`/outfits/${outfit.id}`}
                    className="inline-flex items-center gap-2 text-gray-600 hover:text-pink-500 transition mb-6"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Detail
                </Link>

                {/* Page Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                        Edit <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Outfit</span>
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Update your outfit details ✨
                    </p>
                </div>

                {/* Form Card */}
                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8">
                    <form onSubmit={handleSubmit}>
                        {/* Image Upload/Preview */}
                        <div className="mb-6">
                            <label className="block text-gray-700 font-medium mb-2">
                                Outfit Image <span className="text-pink-500">*</span>
                            </label>
                            
                            <div className="relative">
                                <img
                                    src={imagePreview}
                                    alt="Preview"
                                    className="w-full h-96 object-cover rounded-xl"
                                />
                                
                                {/* Change Image Button */}
                                <label className="absolute bottom-4 right-4 bg-gradient-to-r from-pink-400 to-purple-400 text-white px-6 py-3 rounded-full cursor-pointer hover:shadow-lg transition font-medium">
                                    📷 Change Image
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={handleImageChange}
                                    />
                                </label>

                                {isNewImage && (
                                    <div className="absolute top-4 left-4 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg text-sm font-medium">
                                        ✓ New image selected
                                    </div>
                                )}
                            </div>
                            {errors.image && (
                                <p className="text-red-500 text-sm mt-1">{errors.image}</p>
                            )}
                            <p className="text-sm text-gray-500 mt-2">
                                Leave unchanged to keep current image
                            </p>
                        </div>

                        {/* Title */}
                        <Input
                            label="Outfit Title"
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            error={errors.title}
                            required
                            placeholder="e.g. Kylie Jenner Winter Outfit"
                            maxLength={150}
                        />

                        {/* Description */}
                        <div className="mb-4">
                            <label className="block text-gray-700 font-medium mb-2">
                                Description
                            </label>
                            <textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition"
                                rows="4"
                                placeholder="Describe your outfit style, occasion, or inspiration..."
                            ></textarea>
                            {errors.description && (
                                <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                            )}
                        </div>

                        {/* Theme & Season */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Select
                                label="Theme"
                                options={themes}
                                value={data.theme}
                                onChange={(e) => setData('theme', e.target.value)}
                                error={errors.theme}
                                required
                                placeholder="Select theme"
                            />

                            <Select
                                label="Season"
                                options={seasons}
                                value={data.season}
                                onChange={(e) => setData('season', e.target.value)}
                                error={errors.season}
                                required
                                placeholder="Select season"
                            />
                        </div>

                        {/* Dominant Colors */}
                        <ColorPicker
                            label="Dominant Colors"
                            colors={data.dominant_colors}
                            onChange={(colors) => setData('dominant_colors', colors)}
                            error={errors.dominant_colors}
                        />

                        {/* Favorite Checkbox */}
                        <div className="mb-6">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.favorite}
                                    onChange={(e) => setData('favorite', e.target.checked)}
                                    className="w-5 h-5 text-pink-500 border-gray-300 rounded focus:ring-pink-400"
                                />
                                <span className="text-gray-700 font-medium">
                                    Mark as favorite ♡
                                </span>
                            </label>
                        </div>

                        {/* Submit Buttons */}
                        <div className="flex gap-4">
                            <Button
                                type="submit"
                                variant="primary"
                                disabled={processing}
                                className="flex-1"
                            >
                                {processing ? 'Updating...' : 'Update Outfit 💕'}
                            </Button>
                            <Button
                                type="button"
                                variant="secondary"
                                href={`/outfits/${outfit.id}`}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </MainLayout>
    );
}