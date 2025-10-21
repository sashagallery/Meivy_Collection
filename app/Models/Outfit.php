<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

class Outfit extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'theme',
        'season',
        'dominant_colors',
        'image',
        'favorite',
    ];

    protected $casts = [
        'dominant_colors' => 'array',
        'favorite' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Append image_url ke setiap query
     */
    protected $appends = ['image_url'];

    /**
     * Accessor untuk mendapatkan URL lengkap gambar
     */
    public function getImageUrlAttribute(): string
    {
        // Jika path dimulai dengan 'images/', ambil dari public
        if (str_starts_with($this->image, 'images/')) {
            return asset($this->image);
        }
        
        // Jika dimulai dengan 'outfits/', ambil dari storage
        if (str_starts_with($this->image, 'outfits/')) {
            return asset('storage/' . $this->image);
        }
        
        // Default: anggap dari storage
        return asset('storage/' . $this->image);
    }

    public function scopeFilterByTheme(Builder $query, ?string $theme): Builder
    {
        return $theme ? $query->where('theme', $theme) : $query;
    }

    public function scopeFilterBySeason(Builder $query, ?string $season): Builder
    {
        return $season ? $query->where('season', $season) : $query;
    }

    public function scopeSearch(Builder $query, ?string $search): Builder
    {
        return $search 
            ? $query->where('title', 'like', '%' . $search . '%')
            : $query;
    }

    public function scopeFavorites(Builder $query): Builder
    {
        return $query->where('favorite', true);
    }
}