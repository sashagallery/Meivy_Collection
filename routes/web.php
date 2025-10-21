<?php

use App\Http\Controllers\OutfitController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Home/Landing Page
Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

// Outfit Routes
Route::resource('outfits', OutfitController::class);

Route::post('/outfits/{outfit}/toggle-favorite', [OutfitController::class, 'toggleFavorite'])
    ->name('outfits.toggle-favorite');

Route::get('/favorites', [OutfitController::class, 'favorites'])
    ->name('outfits.favorites');

    Route::get('/test-outfits', function () {
    $outfits = \App\Models\Outfit::all();
    return response()->json([
        'count' => $outfits->count(),
        'data' => $outfits,
    ]);
});