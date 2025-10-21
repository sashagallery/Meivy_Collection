<?php

namespace App\Http\Controllers;

use App\Models\Outfit;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Redirect;

class OutfitController extends Controller
{
    /**
     * Display a listing of outfits with filters and pagination
     * Menampilkan galeri outfit dengan filter dan pagination
     * 
     * @param Request $request
     * @return Response
     */
    public function index(Request $request): Response
{
    // Ambil parameter filter dari request
    $theme = $request->input('theme');
    $season = $request->input('season');
    $search = $request->input('search');
    
    // Query outfits dengan filter dan pagination
    $outfits = Outfit::query()
        ->filterByTheme($theme)
        ->filterBySeason($season)
        ->search($search)
        ->latest()
        ->paginate(12)
        ->withQueryString();

    // Transform untuk add image_url
    $outfits->getCollection()->transform(function ($outfit) {
        if (!isset($outfit->image_url)) {
            $outfit->image_url = asset($outfit->image);
        }
        return $outfit;
    });

    return Inertia::render('Outfits/Index', [
        'outfits' => $outfits,
        'filters' => [
            'theme' => $theme,
            'season' => $season,
            'search' => $search,
        ],
    ]);
}
    /**
     * Show the form for creating a new outfit
     * Menampilkan form untuk menambah outfit baru
     * 
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('Outfits/Create');
    }

    /**
     * Store a newly created outfit in database
     * Menyimpan outfit baru ke database
     * 
     * @param Request $request
     * @return RedirectResponse
     */
    public function store(Request $request): RedirectResponse
{
    // Validasi input dari form
    $validated = $request->validate([
        'title' => 'required|string|max:150',
        'description' => 'nullable|string',
        'theme' => 'required|in:Soft Girl,Minimal,Street,Chic,Elegant,Cozy,Streetwear',
        'season' => 'required|in:Spring,Summer,Autumn,Winter,Daily',
        'dominant_colors' => 'nullable|array',
        'dominant_colors.*' => 'string',
        'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
        'favorite' => 'nullable|boolean',
    ]);

    // Set default favorite jika tidak ada
    $validated['favorite'] = $request->boolean('favorite');

    // Upload gambar ke storage/app/public/outfits
    if ($request->hasFile('image')) {
        $imagePath = $request->file('image')->store('outfits', 'public');
        $validated['image'] = $imagePath;
    }

    // Buat outfit baru
    Outfit::create($validated);

    // Redirect ke index dengan pesan sukses
    return redirect()->route('outfits.index')
        ->with('success', 'Outfit created successfully! ✨');
}

    /**
     * Display the specified outfit detail
     * Menampilkan detail outfit
     * 
     * @param Outfit $outfit
     * @return Response
     */
    public function show(Outfit $outfit): Response
    {
        return Inertia::render('Outfits/Show', [
            'outfit' => $outfit,
        ]);
    }

    /**
     * Show the form for editing the specified outfit
     * Menampilkan form untuk edit outfit
     * 
     * @param Outfit $outfit
     * @return Response
     */
    public function edit(Outfit $outfit): Response
    {
        return Inertia::render('Outfits/Edit', [
            'outfit' => $outfit,
        ]);
    }

    /**
     * Update the specified outfit in database
     * Update data outfit di database
     * 
     * @param Request $request
     * @param Outfit $outfit
     * @return RedirectResponse
     */
    public function update(Request $request, Outfit $outfit): RedirectResponse
    {
        // Validasi input
        $validated = $request->validate([
            'title' => 'required|string|max:150',
            'description' => 'nullable|string',
            'theme' => 'required|in:Soft Girl,Minimal,Street,Chic,Elegant,Cozy,Streetwear',
            'season' => 'required|in:Spring,Summer,Autumn,Winter,Daily',
            'dominant_colors' => 'nullable|array',
            'dominant_colors.*' => 'string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'favorite' => 'boolean',
        ]);

        // Jika ada upload gambar baru, hapus gambar lama dan upload yang baru
        if ($request->hasFile('image')) {
            // Hapus gambar lama dari storage
            if ($outfit->image) {
                Storage::disk('public')->delete($outfit->image);
            }
            
            // Upload gambar baru
            $imagePath = $request->file('image')->store('outfits', 'public');
            $validated['image'] = $imagePath;
        }

        // Update outfit
        $outfit->update($validated);

        // Redirect dengan pesan sukses
        return Redirect::route('outfits.show', $outfit)
            ->with('success', 'Outfit updated successfully! 💕');
    }

    /**
     * Remove the specified outfit from database
     * Hapus outfit dari database
     * 
     * @param Outfit $outfit
     * @return RedirectResponse
     */
    public function destroy(Outfit $outfit): RedirectResponse
    {
        // Hapus file gambar dari storage
        if ($outfit->image) {
            Storage::disk('public')->delete($outfit->image);
        }

        // Hapus record dari database
        $outfit->delete();

        // Redirect ke index dengan pesan sukses
        return Redirect::route('outfits.index')
            ->with('success', 'Outfit deleted successfully.');
    }

    /**
     * Toggle favorite status of an outfit
     * Toggle status favorit outfit
     * 
     * @param Outfit $outfit
     * @return RedirectResponse
     */
    public function toggleFavorite(Outfit $outfit): RedirectResponse
    {
        // Toggle nilai favorite (true <-> false)
        $outfit->update([
            'favorite' => !$outfit->favorite
        ]);

        return back()->with('success', 'Favorite status updated! ♡');
    }

    /**
     * Display only favorite outfits
     * Menampilkan hanya outfit favorit
     * 
     * @return Response
     */
    public function favorites(): Response
    {
        $outfits = Outfit::favorites()
            ->latest()
            ->paginate(12);

        return Inertia::render('Outfits/Favorites', [
            'outfits' => $outfits,
        ]);
    }
}