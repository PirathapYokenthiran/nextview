<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * @var array<string, string>
     */
    private array $subscriptionImagesByTitle = [
        'Life Time' => '/images/life-time.png',
        '15 Month' => '/images/15-month.png',
        '12 Month' => '/images/12-month.png',
    ];

    public function up(): void
    {
        if (! Schema::hasTable('region_package_products')) {
            return;
        }

        foreach ($this->subscriptionImagesByTitle as $title => $imagePath) {
            DB::table('region_package_products')
                ->where('title', $title)
                ->update([
                    'image_path' => $imagePath,
                    'screen_label' => null,
                    'updated_at' => now(),
                ]);
        }
    }

    public function down(): void
    {
        // No rollback needed.
    }
};
