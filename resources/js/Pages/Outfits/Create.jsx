import React, { useState } from 'react';
import MainLayout from '../../Components/Layout/MainLayout';
import Input from '../../Components/UI/Input';
import Select from '../../Components/UI/Select';
import ColorPicker from '../../Components/UI/ColorPicker';
import Button from '../../Components/UI/Button';
import { useForm } from '@inertiajs/react';

/**
 * Create Page - Form untuk menambah outfit baru
 */
export default function Create() {
    const [imagePreview, setImagePreview] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        description: '',
        theme: '',
        season: '',
        dominant_colors: [],
        image: null,
        favorite: false,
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
        
        // Log data untuk debugging
        console.log('Submitting form with data:', data);
        
        post(route('outfits.store'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                console.log('Success!');
                reset();
            },
            onError: (errors) => {
                console.error('Validation errors:', errors);
            },
        });
    };

    return (
        <MainLayout>
            <div className="max-w-4xl mx-auto">
                {/* Page Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                        Upload New <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Outfit</span>
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Share your style inspiration with the community ✨
                    </p>
                </div>

                {/* Show Errors */}
                {Object.keys(errors).length > 0 && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
                        <p className="font-bold">Please fix the following errors:</p>
                        <ul className="list-disc list-inside mt-2">
                            {Object.keys(errors).map((key) => (
                                <li key={key}>{errors[key]}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Form Card */}
                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8">
                    <form onSubmit={handleSubmit}>
                        {/* Image Upload */}
                        <div className="mb-6">
                            <label className="block text-gray-700 font-medium mb-2">
                                Outfit Image <span className="text-pink-500">*</span>
                            </label>
                            
                            <div className="relative">
                                {imagePreview ? (
                                    <div className="relative">
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            className="w-full h-96 object-cover rounded-xl"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setImagePreview(null);
                                                setData('image', null);
                                            }}
                                            className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </div>
                                ) : (
                                    <label className="flex flex-col items-center justify-center w-full h-96 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-pink-400 transition bg-gray-50">
                                        <div className="text-center">
                                            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            <p className="text-gray-600 mb-2">Click to upload outfit image</p>
                                            <p className="text-sm text-gray-500">JPG, PNG or WEBP (MAX. 2MB)</p>
                                        </div>
                                        <input
                                            type="file"
                                            className="hidden"
                                            accept="image/jpeg,image/png,image/webp"
                                            onChange={handleImageChange}
                                        />
                                    </label>
                                )}
                            </div>
                            {errors.image && (
                                <p className="text-red-500 text-sm mt-1">{errors.image}</p>
                            )}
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
                            label="Dominant Colors (Optional)"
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
                                {processing ? 'Uploading...' : 'Upload Outfit ✨'}
                            </Button>
                            <Button
                                type="button"
                                variant="secondary"
                                href="/outfits"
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