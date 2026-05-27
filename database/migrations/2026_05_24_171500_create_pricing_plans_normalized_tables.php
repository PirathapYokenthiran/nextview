<?php

use App\Models\PageSection;
use App\Models\Section;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pricing_plan_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('label', 255)->nullable();
            $table->string('title', 255)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        Schema::create('pricing_plan_cards', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pricing_plan_setting_id')->constrained('pricing_plan_settings')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('badge', 255)->nullable();
            $table->string('plan_title', 255)->nullable();
            $table->string('plan_subtitle', 255)->nullable();
            $table->string('top_image_path', 500)->nullable();
            $table->string('background_image_path', 500)->nullable();
            $table->json('features')->nullable();
            $table->string('button_text', 255)->nullable();
            $table->string('button_url', 500)->nullable();
            $table->timestamps();
            $table->index(['pricing_plan_setting_id', 'sort_order'], 'pricing_cards_sort_idx');
        });

        if (! class_exists(PageSection::class) || ! class_exists(Section::class)) {
            return;
        }

        $sections = PageSection::where('key', 'pricing_plans')->get();
        foreach ($sections as $pageSection) {
            $normalized = Section::with('contents')
                ->where('page_id', $pageSection->page_id)
                ->where('key', 'pricing_plans')
                ->first();
            $content = $normalized ? $normalized->toContentArray() : (array) ($pageSection->content ?? []);

            $settingId = DB::table('pricing_plan_settings')->insertGetId([
                'page_section_id' => $pageSection->id,
                'label' => $this->nullableString($content['label'] ?? null),
                'title' => $this->nullableString($content['title'] ?? null),
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $cards = is_array($content['cards'] ?? null) ? $content['cards'] : [];
            foreach ($cards as $index => $card) {
                if (! is_array($card)) {
                    continue;
                }
                $features = is_array($card['features'] ?? null)
                    ? array_values(array_filter(array_map(fn ($line) => trim((string) $line), $card['features']), fn ($line) => $line !== ''))
                    : [];

                DB::table('pricing_plan_cards')->insert([
                    'pricing_plan_setting_id' => $settingId,
                    'sort_order' => (int) $index,
                    'badge' => $this->nullableString($card['badge'] ?? null) ?? 'Any Device',
                    'plan_title' => $this->nullableString($card['planTitle'] ?? null),
                    'plan_subtitle' => $this->nullableString($card['planSubtitle'] ?? null),
                    'top_image_path' => $this->nullableString($card['deviceImage'] ?? null),
                    'background_image_path' => $this->nullableString($card['backgroundImage'] ?? null),
                    'features' => $features !== [] ? json_encode($features, JSON_UNESCAPED_UNICODE) : null,
                    'button_text' => $this->nullableString($card['buttonText'] ?? null) ?? 'Contact Us',
                    'button_url' => $this->nullableString($card['buttonUrl'] ?? null) ?? '/contact',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('pricing_plan_cards');
        Schema::dropIfExists('pricing_plan_settings');
    }

    private function nullableString(mixed $value): ?string
    {
        $text = trim((string) ($value ?? ''));
        return $text !== '' ? $text : null;
    }
};

