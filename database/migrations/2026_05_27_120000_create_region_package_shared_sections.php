<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('region_package_shared_trial_settings', function (Blueprint $table) {
            $table->id();
            $table->string('label')->nullable();
            $table->string('title')->nullable();
            $table->text('subtitle')->nullable();
            $table->string('price_prefix')->nullable();
            $table->string('price_suffix')->nullable();
            $table->string('price_note')->nullable();
            $table->string('primary_cta_text')->nullable();
            $table->string('primary_cta_url', 500)->nullable();
            $table->string('secondary_cta_text')->nullable();
            $table->string('secondary_cta_url', 500)->nullable();
            $table->string('background_image', 500)->nullable();
            $table->string('shape_image', 500)->nullable();
            $table->timestamps();
        });

        Schema::create('region_package_shared_faq_settings', function (Blueprint $table) {
            $table->id();
            $table->string('label')->nullable();
            $table->string('title')->nullable();
            $table->string('image_path', 500)->nullable();
            $table->timestamps();
        });

        Schema::create('region_package_shared_faq_items', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('region_package_shared_faq_setting_id');
            $table->foreign('region_package_shared_faq_setting_id', 'rp_shared_faq_items_setting_fk')
                ->references('id')
                ->on('region_package_shared_faq_settings')
                ->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->text('question')->nullable();
            $table->text('answer')->nullable();
            $table->timestamps();
        });

        $this->backfillFromEurope();
    }

    public function down(): void
    {
        Schema::dropIfExists('region_package_shared_faq_items');
        Schema::dropIfExists('region_package_shared_faq_settings');
        Schema::dropIfExists('region_package_shared_trial_settings');
    }

    private function backfillFromEurope(): void
    {
        $sourcePageId = DB::table('region_package_pages')->where('region_slug', 'europe')->value('id')
            ?? DB::table('region_package_pages')->orderBy('id')->value('id');

        $trial = $sourcePageId
            ? DB::table('region_package_trial_settings')->where('region_package_page_id', $sourcePageId)->first()
            : null;

        $faq = $sourcePageId
            ? DB::table('region_package_faq_settings')->where('region_package_page_id', $sourcePageId)->first()
            : null;

        $faqItems = $faq
            ? DB::table('region_package_faq_items')
                ->where('region_package_faq_setting_id', $faq->id)
                ->orderBy('sort_order')
                ->get()
            : collect();

        DB::table('region_package_shared_trial_settings')->insert([
            'label' => $trial?->label ?? 'TRIAL',
            'title' => $trial?->title ?? "Start now. Don't hesitate to test our service",
            'subtitle' => $trial?->subtitle ?? 'Test account. Get full access to all channels and VOD',
            'price_prefix' => $trial?->price_prefix ?? 'free',
            'price_suffix' => $trial?->price_suffix ?? '/ 1 Day',
            'price_note' => $trial?->price_note ?? '1 Day Test Satisfied',
            'primary_cta_text' => $trial?->primary_cta_text ?? 'Test Now Our Service',
            'primary_cta_url' => $trial?->primary_cta_url ?? '/contact',
            'secondary_cta_text' => $trial?->secondary_cta_text ?? 'Call: +442037690498 For Any Enquiry',
            'secondary_cta_url' => $trial?->secondary_cta_url ?? 'tel:+442037690498',
            'background_image' => $trial?->background_image ?? '/images/person_1779701690.png',
            'shape_image' => $trial?->shape_image ?? '/images/shape.png',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $faqSettingId = DB::table('region_package_shared_faq_settings')->insertGetId([
            'label' => $faq?->label ?? 'FAQ',
            'title' => $faq?->title ?? 'Find what you want to know',
            'image_path' => $faq?->image_path ?? '/images/girl_1779532683.png',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $items = $faqItems;
        if ($items->isEmpty()) {
            $items = collect([
                (object) [
                    'question' => 'What Devices Are Supported for Vbox TV?',
                    'answer' => 'Our VboxTV service is compatible with a wide range of devices, including Smart TVs (Samsung, LG, etc.), Streaming Devices (Firestick, Roku, Chromecast, NVIDIA Shield), Mobile Devices (Android, iOS), Computers (Windows, Mac), Gaming Consoles (PlayStation, Xbox). Simply download the app and start streaming on your preferred device.',
                ],
            ]);
        }

        foreach ($items as $index => $item) {
            DB::table('region_package_shared_faq_items')->insert([
                'region_package_shared_faq_setting_id' => $faqSettingId,
                'sort_order' => (int) $index,
                'question' => $item->question,
                'answer' => $item->answer,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
};
