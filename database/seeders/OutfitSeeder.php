<?php

namespace Database\Seeders;

use App\Models\Outfit;
use Illuminate\Database\Seeder;

class OutfitSeeder extends Seeder
{
    /**
     * Run the database seeds.
     * Mengisi tabel outfits dengan 6 data contoh outfit
     * Gambar diambil dari public/images/
     */
    public function run(): void
    {
        $outfits = [
            [
                'title' => 'Kylie Jenner Winter Elegance',
                'description' => 'Luxurious winter outfit inspired by Kylie Jenner. Perfect for upscale events and cold weather glamour. Features oversized coat with neutral tones.',
                'theme' => 'Chic',
                'season' => 'Winter',
                'dominant_colors' => ['#D4C4B0', '#8B7355', '#F5F5DC'],
                'image' => 'images/Outfit1.jpg', // Path dari public
                'favorite' => true,
            ],
            [
                'title' => 'Soft Girl Spring Aesthetic',
                'description' => 'Delicate and feminine spring outfit with pastel colors. Ideal for brunch dates, café hopping, or casual strolls in the park.',
                'theme' => 'Soft Girl',
                'season' => 'Spring',
                'dominant_colors' => ['#FFB6C1', '#E6E6FA', '#FFF0F5'],
                'image' => 'images/Outfit2.jpg',
                'favorite' => false,
            ],
            [
                'title' => 'Minimalist Daily Wear',
                'description' => 'Clean and simple outfit perfect for everyday activities. Comfortable yet stylish with neutral color palette and timeless pieces.',
                'theme' => 'Minimal',
                'season' => 'Daily',
                'dominant_colors' => ['#F5F5F5', '#000000', '#FFFFFF'],
                'image' => 'images/Outfit3.jpg',
                'favorite' => true,
            ],
            [
                'title' => 'Summer Street Style Vibes',
                'description' => 'Bold and trendy streetwear outfit for summer adventures. Perfect for festivals, outdoor concerts, or hanging out with friends.',
                'theme' => 'Street',
                'season' => 'Summer',
                'dominant_colors' => ['#FF6B6B', '#4ECDC4', '#FFE66D'],
                'image' => 'images/Outfit4.jpg',
                'favorite' => false,
            ],
            [
                'title' => 'Cozy Autumn Layers',
                'description' => 'Warm and comfortable autumn outfit with layered pieces. Perfect for pumpkin spice latte runs and fall photoshoots.',
                'theme' => 'Cozy',
                'season' => 'Autumn',
                'dominant_colors' => ['#C19A6B', '#8B4513', '#DEB887'],
                'image' => 'images/Outfit5.jpg',
                'favorite' => true,
            ],
            [
                'title' => 'Elegant Evening Ensemble',
                'description' => 'Sophisticated and glamorous outfit for special occasions. Ideal for dinner dates, cocktail parties, or night events.',
                'theme' => 'Elegant',
                'season' => 'Winter',
                'dominant_colors' => ['#000000', '#C0C0C0', '#FFD700'],
                'image' => 'images/Outfit6.jpg',
                'favorite' => false,
            ],
        ];

        // Insert semua data outfit ke database
        foreach ($outfits as $outfit) {
            Outfit::create($outfit);
        }
    }
}