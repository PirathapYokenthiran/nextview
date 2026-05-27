<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('region_package_products')) {
            return;
        }

        DB::table('region_package_products')
            ->where('title', '15 Month')
            ->update([
                'image_path' => '/images/15-month.png',
                'screen_label' => null,
                'updated_at' => now(),
            ]);
    }

    public function down(): void
    {
        // No rollback needed.
    }
};
