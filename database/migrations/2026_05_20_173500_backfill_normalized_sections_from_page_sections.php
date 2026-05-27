<?php

use App\Models\PageSection;
use App\Models\Section;
use App\Models\SectionContent;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        if (! class_exists(PageSection::class) || ! class_exists(Section::class) || ! class_exists(SectionContent::class)) {
            return;
        }

        PageSection::query()->orderBy('id')->chunkById(100, function ($pageSections): void {
            foreach ($pageSections as $legacy) {
                $section = Section::updateOrCreate(
                    [
                        'page_id' => $legacy->page_id,
                        'key' => $legacy->key,
                    ],
                    [
                        'order' => $legacy->order ?? 0,
                    ]
                );

                $content = (array) ($legacy->content ?? []);
                foreach ($content as $name => $value) {
                    $isScalar = is_scalar($value) || $value === null;
                    SectionContent::updateOrCreate(
                        [
                            'section_id' => $section->id,
                            'name' => (string) $name,
                        ],
                        [
                            'value' => $isScalar ? (string) ($value ?? '') : (string) json_encode($value),
                            'type' => $isScalar ? 'string' : 'json',
                        ]
                    );
                }
            }
        });
    }

    public function down(): void
    {
        // Backfill only migration; no destructive rollback.
    }
};
