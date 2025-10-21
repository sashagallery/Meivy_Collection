<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     * Membuat tabel outfits untuk menyimpan data koleksi fashion
     */
    public function up(): void
    {
        Schema::create('outfits', function (Blueprint $table) {
            $table->id();
            
            // Field title - nama gaya/tema outfit
            $table->string('title', 150);
            
            // Field description - deskripsi singkat (opsional)
            $table->text('description')->nullable();
            
            // Field theme - kategori gaya outfit
            // Contoh: Soft Girl, Minimal, Street, Chic
            $table->enum('theme', [
                'Soft Girl', 
                'Minimal', 
                'Street', 
                'Chic',
                'Elegant',
                'Cozy',
                'Streetwear'
            ]);
            
            // Field season - musim/waktu penggunaan outfit
            $table->enum('season', [
                'Spring', 
                'Summer', 
                'Autumn', 
                'Winter',
                'Daily'
            ]);
            
            // Field dominant_colors - menyimpan array warna dalam format JSON
            // Contoh: ["#FFB6C1", "#FFC0CB", "#E6E6FA"]
            $table->json('dominant_colors')->nullable();
            
            // Field image - path/nama file gambar outfit
            $table->string('image');
            
            // Field favorite - menandai outfit favorit
            $table->boolean('favorite')->default(false);
            
            // Timestamps (created_at, updated_at)
            $table->timestamps();
            
            // Index untuk optimasi query filtering
            $table->index('theme');
            $table->index('season');
            $table->index('favorite');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('outfits');
    }
};