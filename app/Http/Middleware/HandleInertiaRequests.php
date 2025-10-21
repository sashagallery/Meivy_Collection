<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template yang di-render pada request pertama
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Defines the props yang dishare ke semua halaman Inertia
     * Data ini tersedia di setiap komponen React
     */
    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            // Flash messages untuk notifikasi
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            
            // App URL
            'appUrl' => config('app.url'),
        ]);
    }
}