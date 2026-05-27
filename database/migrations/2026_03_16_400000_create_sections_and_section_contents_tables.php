<?php

use App\Models\Page;
use App\Models\PageSection;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Generic sections table (parallel to existing page_sections for now)
        Schema::create('sections', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_id')->constrained('pages')->cascadeOnDelete();
            $table->string('key', 100); // e.g. hero, who_we_are, faq
            $table->unsignedInteger('order')->default(0);
            $table->timestamps();
            $table->unique(['page_id', 'key']);
        });

        // Generic name/value content rows for each section
        Schema::create('section_contents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('section_id')->constrained('sections')->cascadeOnDelete();
            $table->string('name', 191); // e.g. headline, image, faq_items[0].q
            $table->longText('value')->nullable();
            $table->string('type', 50)->nullable(); // optional: string, text, json, image, etc.
            $table->timestamps();
            $table->unique(['section_id', 'name']);
        });

        // Optional: shallow backfill from existing page_sections → sections/section_contents
        if (!class_exists(Page::class) || !class_exists(PageSection::class)) {
            return;
        }

        $pages = Page::with('sections')->get();
        foreach ($pages as $page) {
            foreach ($page->sections as $legacySection) {
                // Create generic section row
                $sectionId = DB::table('sections')->insertGetId([
                    'page_id' => $page->id,
                    'key' => $legacySection->key,
                    'order' => $legacySection->order ?? 0,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                $content = (array) ($legacySection->content ?? []);

                // Flatten first-level keys into name/value rows.
                foreach ($content as $name => $value) {
                    DB::table('section_contents')->insert([
                        'section_id' => $sectionId,
                        'name' => (string) $name,
                        'value' => is_scalar($value) ? (string) $value : json_encode($value),
                        'type' => is_scalar($value) ? 'string' : 'json',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('section_contents');
        Schema::dropIfExists('sections');
    }
};

