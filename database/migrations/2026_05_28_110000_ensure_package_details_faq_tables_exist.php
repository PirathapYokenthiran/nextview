<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('package_details_faq_settings')) {
            Schema::create('package_details_faq_settings', function (Blueprint $table) {
                $table->id();
                $table->string('label');
                $table->string('title');
                $table->string('image_path', 500);
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('package_details_faq_items')) {
            Schema::create('package_details_faq_items', function (Blueprint $table) {
                $table->id();
                $table->foreignId('package_details_faq_setting_id')
                    ->constrained('package_details_faq_settings')
                    ->cascadeOnDelete();
                $table->unsignedInteger('sort_order')->default(0);
                $table->text('question');
                $table->text('answer');
                $table->timestamps();
            });
        }

        if (DB::table('package_details_faq_settings')->count() === 0) {
            $settingId = (int) DB::table('package_details_faq_settings')->insertGetId([
                'label' => 'FAQ',
                'title' => 'Find what you want to know',
                'image_path' => '/images/girl_1779532683.png',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            DB::table('package_details_faq_items')->insert([
                'package_details_faq_setting_id' => $settingId,
                'sort_order' => 0,
                'question' => 'What Devices Are Supported for Vbox TV?',
                'answer' => 'Our VboxTV service is compatible with a wide range of devices, including Smart TVs (Samsung, LG, etc.), Streaming Devices (Firestick, Roku, Chromecast, NVIDIA Shield), Mobile Devices (Android, iOS), Computers (Windows, Mac), Gaming Consoles (PlayStation, Xbox). Simply download the app and start streaming on your preferred device.',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    public function down(): void
    {
        // Keep tables — repair migration only.
    }
};
