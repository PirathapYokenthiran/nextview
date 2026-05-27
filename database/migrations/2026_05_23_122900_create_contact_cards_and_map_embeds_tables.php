<?php

use App\Models\PageSection;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('contact_cards', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('card_type', 20); // location|phone|mail
            $table->string('title', 255)->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
            $table->index(['page_section_id', 'sort_order']);
        });

        Schema::create('contact_card_lines', function (Blueprint $table) {
            $table->id();
            $table->foreignId('contact_card_id')->constrained('contact_cards')->cascadeOnDelete();
            $table->string('line_text', 500);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
            $table->index(['contact_card_id', 'sort_order']);
        });

        Schema::create('contact_map_embeds', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('embed_src', 2000)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        if (! class_exists(PageSection::class)) {
            return;
        }

        $cardSections = PageSection::where('key', 'contact_cards')->get();
        foreach ($cardSections as $section) {
            $cards = (array) (($section->content ?? [])['cards'] ?? []);
            foreach ($cards as $cardIndex => $card) {
                if (! is_array($card)) {
                    continue;
                }

                $cardId = DB::table('contact_cards')->insertGetId([
                    'page_section_id' => $section->id,
                    'card_type' => trim((string) ($card['type'] ?? 'location')) ?: 'location',
                    'title' => trim((string) ($card['title'] ?? '')),
                    'sort_order' => $cardIndex,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                $lines = is_array($card['lines'] ?? null) ? $card['lines'] : [];
                foreach ($lines as $lineIndex => $line) {
                    $lineText = trim((string) $line);
                    if ($lineText === '') {
                        continue;
                    }

                    DB::table('contact_card_lines')->insert([
                        'contact_card_id' => $cardId,
                        'line_text' => $lineText,
                        'sort_order' => $lineIndex,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }
        }

        $mapSections = PageSection::where('key', 'map_embed')->get();
        foreach ($mapSections as $section) {
            $src = trim((string) (($section->content ?? [])['src'] ?? ''));
            DB::table('contact_map_embeds')->insert([
                'page_section_id' => $section->id,
                'embed_src' => $src !== '' ? $src : null,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('contact_map_embeds');
        Schema::dropIfExists('contact_card_lines');
        Schema::dropIfExists('contact_cards');
    }
};
