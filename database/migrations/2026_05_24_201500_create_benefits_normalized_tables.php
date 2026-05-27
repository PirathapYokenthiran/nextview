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
        Schema::create('benefit_section_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('label', 255)->nullable();
            $table->string('title', 255)->nullable();
            $table->string('image_path', 500)->nullable();
            $table->string('badge_label', 255)->nullable();
            $table->string('badge_value', 255)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        Schema::create('benefit_section_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('benefit_section_setting_id')->constrained('benefit_section_settings')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('icon', 100)->nullable();
            $table->string('title', 255)->nullable();
            $table->text('description')->nullable();
            $table->timestamps();
            $table->index(['benefit_section_setting_id', 'sort_order'], 'benefit_items_sort_idx');
        });

        Schema::create('benefits_stats_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        Schema::create('benefits_stats_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('benefits_stats_setting_id')->constrained('benefits_stats_settings')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->decimal('target_value', 12, 2)->default(0);
            $table->string('label', 255)->nullable();
            $table->timestamps();
            $table->index(['benefits_stats_setting_id', 'sort_order'], 'benefits_stats_items_sort_idx');
        });

        if (! class_exists(PageSection::class) || ! class_exists(Section::class)) {
            return;
        }

        $this->backfillBenefitsSections();
        $this->backfillBenefitsStatsSections();
    }

    public function down(): void
    {
        Schema::dropIfExists('benefits_stats_items');
        Schema::dropIfExists('benefits_stats_settings');
        Schema::dropIfExists('benefit_section_items');
        Schema::dropIfExists('benefit_section_settings');
    }

    private function backfillBenefitsSections(): void
    {
        $sections = PageSection::where('key', 'benefits')->get();
        foreach ($sections as $pageSection) {
            $normalized = Section::with('contents')
                ->where('page_id', $pageSection->page_id)
                ->where('key', 'benefits')
                ->first();
            $content = $normalized ? $normalized->toContentArray() : (array) ($pageSection->content ?? []);

            $settingId = DB::table('benefit_section_settings')->insertGetId([
                'page_section_id' => $pageSection->id,
                'label' => $this->nullableString($content['label'] ?? ($content['name'] ?? null)),
                'title' => $this->nullableString($content['title'] ?? ($content['headline'] ?? null)),
                'image_path' => $this->nullableString($content['image'] ?? null),
                'badge_label' => $this->nullableString($content['badgeLabel'] ?? null),
                'badge_value' => $this->nullableString($content['badgeValue'] ?? null),
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $items = is_array($content['items'] ?? null) ? $content['items'] : [];
            foreach ($items as $index => $item) {
                if (! is_array($item)) {
                    continue;
                }
                DB::table('benefit_section_items')->insert([
                    'benefit_section_setting_id' => $settingId,
                    'sort_order' => (int) $index,
                    'icon' => $this->nullableString($item['icon'] ?? null),
                    'title' => $this->nullableString($item['title'] ?? null),
                    'description' => $this->nullableText($item['desc'] ?? null),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    private function backfillBenefitsStatsSections(): void
    {
        $sections = PageSection::where('key', 'benefits_stats')->get();
        foreach ($sections as $pageSection) {
            $normalized = Section::with('contents')
                ->where('page_id', $pageSection->page_id)
                ->where('key', 'benefits_stats')
                ->first();
            $content = $normalized ? $normalized->toContentArray() : (array) ($pageSection->content ?? []);

            $settingId = DB::table('benefits_stats_settings')->insertGetId([
                'page_section_id' => $pageSection->id,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $stats = is_array($content['stats'] ?? null) ? $content['stats'] : [];
            foreach ($stats as $index => $item) {
                if (! is_array($item)) {
                    continue;
                }
                $targetRaw = $item['target'] ?? 0;
                $target = is_numeric($targetRaw) ? (float) $targetRaw : 0;
                DB::table('benefits_stats_items')->insert([
                    'benefits_stats_setting_id' => $settingId,
                    'sort_order' => (int) $index,
                    'target_value' => $target,
                    'label' => $this->nullableString($item['label'] ?? null),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    private function nullableString(mixed $value): ?string
    {
        $text = trim((string) ($value ?? ''));
        return $text !== '' ? $text : null;
    }

    private function nullableText(mixed $value): ?string
    {
        $text = trim((string) ($value ?? ''));
        return $text !== '' ? $text : null;
    }
};

