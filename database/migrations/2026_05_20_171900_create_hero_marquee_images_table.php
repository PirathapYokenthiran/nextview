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
        Schema::create('hero_marquee_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('row_key', 10); // row1, row2, row3
            $table->unsignedTinyInteger('slot_index'); // 0..2
            $table->string('image_path', 500)->nullable();
            $table->timestamps();
            $table->unique(['page_section_id', 'row_key', 'slot_index'], 'hero_marquee_unique_slot');
        });

        if (! class_exists(PageSection::class)) {
            return;
        }

        $sections = PageSection::where('key', 'hero_marquee_images')->get();
        foreach ($sections as $section) {
            $content = (array) ($section->content ?? []);
            $rows = $this->normalizeRows($content);

            foreach (['row1', 'row2', 'row3'] as $rowKey) {
                foreach ([0, 1, 2] as $slotIndex) {
                    DB::table('hero_marquee_images')->insert([
                        'page_section_id' => $section->id,
                        'row_key' => $rowKey,
                        'slot_index' => $slotIndex,
                        'image_path' => $rows[$rowKey][$slotIndex] ?: null,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('hero_marquee_images');
    }

    /**
     * @param array<string, mixed> $raw
     * @return array<string, array<int, string>>
     */
    private function normalizeRows(array $raw): array
    {
        $rows = [
            'row1' => ['', '', ''],
            'row2' => ['', '', ''],
            'row3' => ['', '', ''],
        ];

        if (isset($raw['row1']) || isset($raw['row2']) || isset($raw['row3'])) {
            foreach (['row1', 'row2', 'row3'] as $rowKey) {
                $source = is_array($raw[$rowKey] ?? null) ? $raw[$rowKey] : [];
                foreach ([0, 1, 2] as $slotIndex) {
                    $rows[$rowKey][$slotIndex] = trim((string) ($source[$slotIndex] ?? ''));
                }
            }
            return $rows;
        }

        $rows['row1'][0] = trim((string) ($raw['row1'][0] ?? ''));
        $rows['row2'][0] = trim((string) ($raw['row2_left'] ?? ''));
        $rows['row2'][1] = trim((string) ($raw['row2_center'] ?? ''));
        $rows['row2'][2] = trim((string) ($raw['row2_right'] ?? ''));
        $rows['row3'][0] = trim((string) ($raw['row3'][0] ?? ''));

        return $rows;
    }
};
