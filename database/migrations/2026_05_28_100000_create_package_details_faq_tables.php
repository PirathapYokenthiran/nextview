<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('package_details_faq_settings', function (Blueprint $table) {
            $table->id();
            $table->string('label');
            $table->string('title');
            $table->string('image_path', 500);
            $table->timestamps();
        });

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

        $settingId = $this->backfillSettings();
        $this->backfillItems($settingId);
        $this->dropLegacyFaqTables();
    }

    public function down(): void
    {
        Schema::dropIfExists('package_details_faq_items');
        Schema::dropIfExists('package_details_faq_settings');
    }

    private function backfillSettings(): int
    {
        $source = null;

        if (Schema::hasTable('region_package_shared_faq_settings')) {
            $source = DB::table('region_package_shared_faq_settings')->first();
        } elseif (Schema::hasTable('region_package_faq_settings')) {
            $source = DB::table('region_package_faq_settings')->first();
        }

        return (int) DB::table('package_details_faq_settings')->insertGetId([
            'label' => $this->nonEmptyString($source?->label ?? null, 'FAQ'),
            'title' => $this->nonEmptyString($source?->title ?? null, 'Find what you want to know'),
            'image_path' => $this->nonEmptyString($source?->image_path ?? null, '/images/girl_1779532683.png'),
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }

    private function backfillItems(int $settingId): void
    {
        $items = collect();

        if (Schema::hasTable('region_package_shared_faq_items')) {
            $sharedSetting = Schema::hasTable('region_package_shared_faq_settings')
                ? DB::table('region_package_shared_faq_settings')->first()
                : null;

            if ($sharedSetting) {
                $items = DB::table('region_package_shared_faq_items')
                    ->where('region_package_shared_faq_setting_id', $sharedSetting->id)
                    ->orderBy('sort_order')
                    ->get();
            }
        }

        if ($items->isEmpty() && Schema::hasTable('region_package_faq_items')) {
            $legacySetting = Schema::hasTable('region_package_faq_settings')
                ? DB::table('region_package_faq_settings')->orderBy('id')->first()
                : null;

            if ($legacySetting) {
                $items = DB::table('region_package_faq_items')
                    ->where('region_package_faq_setting_id', $legacySetting->id)
                    ->orderBy('sort_order')
                    ->get();
            }
        }

        if ($items->isEmpty()) {
            $items = collect([
                (object) [
                    'question' => 'What Devices Are Supported for Vbox TV?',
                    'answer' => 'Our VboxTV service is compatible with a wide range of devices, including Smart TVs (Samsung, LG, etc.), Streaming Devices (Firestick, Roku, Chromecast, NVIDIA Shield), Mobile Devices (Android, iOS), Computers (Windows, Mac), Gaming Consoles (PlayStation, Xbox). Simply download the app and start streaming on your preferred device.',
                ],
            ]);
        }

        foreach ($items as $index => $item) {
            $question = trim((string) ($item->question ?? ''));
            $answer = trim((string) ($item->answer ?? ''));

            if ($question === '' || $answer === '') {
                continue;
            }

            DB::table('package_details_faq_items')->insert([
                'package_details_faq_setting_id' => $settingId,
                'sort_order' => (int) $index,
                'question' => $question,
                'answer' => $answer,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    private function dropLegacyFaqTables(): void
    {
        Schema::dropIfExists('region_package_shared_faq_items');
        Schema::dropIfExists('region_package_shared_faq_settings');
        Schema::dropIfExists('region_package_faq_items');
        Schema::dropIfExists('region_package_faq_settings');
    }

    private function nonEmptyString(?string $value, string $fallback): string
    {
        $trimmed = trim((string) ($value ?? ''));

        return $trimmed !== '' ? $trimmed : $fallback;
    }
};
