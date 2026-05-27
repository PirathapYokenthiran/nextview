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
        Schema::create('coverage_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('label', 255)->nullable();
            $table->string('title', 255)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        Schema::create('coverage_cards', function (Blueprint $table) {
            $table->id();
            $table->foreignId('coverage_setting_id')->constrained('coverage_settings')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('image_path', 500)->nullable();
            $table->string('title', 255)->nullable();
            $table->string('link_url', 500)->nullable();
            $table->timestamps();
            $table->index(['coverage_setting_id', 'sort_order'], 'coverage_cards_sort_idx');
        });

        if (! class_exists(PageSection::class) || ! class_exists(Section::class)) {
            return;
        }

        $sections = PageSection::where('key', 'coverages')->get();
        foreach ($sections as $pageSection) {
            $normalized = Section::with('contents')
                ->where('page_id', $pageSection->page_id)
                ->where('key', 'coverages')
                ->first();
            $content = $normalized ? $normalized->toContentArray() : (array) ($pageSection->content ?? []);

            $settingId = DB::table('coverage_settings')->insertGetId([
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
                DB::table('coverage_cards')->insert([
                    'coverage_setting_id' => $settingId,
                    'sort_order' => (int) $index,
                    'image_path' => $this->nullableString($card['image'] ?? null),
                    'title' => $this->nullableString($card['title'] ?? null),
                    'link_url' => $this->nullableString($card['link'] ?? null) ?? '#',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('coverage_cards');
        Schema::dropIfExists('coverage_settings');
    }

    private function nullableString(mixed $value): ?string
    {
        $text = trim((string) ($value ?? ''));
        return $text !== '' ? $text : null;
    }
};

