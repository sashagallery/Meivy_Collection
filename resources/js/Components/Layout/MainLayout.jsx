import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FlashMessage from '../UI/FlashMessage';
import { usePage } from '@inertiajs/react';

/**
 * Main Layout Component
 * Layout utama yang membungkus semua halaman dengan Navbar dan Footer
 * Background menggunakan gradient soft pink-lilac sesuai tema
 */
export default function MainLayout({ children }) {
    const { flash } = usePage().props;

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-cream-50">
            {/* Navbar */}
            <Navbar />
            
            {/* Flash Message untuk notifikasi */}
            {flash.success && <FlashMessage message={flash.success} type="success" />}
            {flash.error && <FlashMessage message={flash.error} type="error" />}
            
            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 min-h-[calc(100vh-200px)]">
                {children}
            </main>
            
            {/* Footer */}
            <Footer />
        </div>
    );
}