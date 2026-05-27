<?php

use App\Models\MissionVision;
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
        Schema::create('mission_vision_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('mission_vision_id')->constrained('mission_visions')->cascadeOnDelete();
            $table->string('item_type', 20); // mission | vision
            $table->unsignedInteger('sort_order')->default(0);
            $table->text('text')->nullable();
            $table->string('title')->nullable();
            $table->text('description')->nullable();
            $table->timestamps();

            $table->index(['mission_vision_id', 'item_type', 'sort_order'], 'mv_items_type_sort_idx');
        });

        if (! class_exists(PageSection::class) || ! class_exists(MissionVision::class)) {
            return;
        }

        $sections = PageSection::where('key', 'mission_vision')->get();

        foreach ($sections as $section) {
            $content = $this->readContent($section);
            $mv = MissionVision::firstOrCreate(['page_section_id' => $section->id]);

            $missionList = is_array($content['missionList'] ?? null) ? $content['missionList'] : [];
            foreach ($missionList as $index => $line) {
                $text = trim((string) $line);
                if ($text === '') {
                    continue;
                }
                DB::table('mission_vision_items')->insert([
                    'mission_vision_id' => $mv->id,
                    'item_type' => 'mission',
                    'sort_order' => (int) $index,
                    'text' => $text,
                    'title' => null,
                    'description' => null,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            $visionList = is_array($content['visionList'] ?? null) ? $content['visionList'] : [];
            foreach ($visionList as $index => $item) {
                if (! is_array($item)) {
                    continue;
                }
                $title = trim((string) ($item['title'] ?? ''));
                $desc = trim((string) ($item['desc'] ?? ($item['description'] ?? '')));
                if ($title === '' && $desc === '') {
                    continue;
                }
                DB::table('mission_vision_items')->insert([
                    'mission_vision_id' => $mv->id,
                    'item_type' => 'vision',
                    'sort_order' => (int) $index,
                    'text' => null,
                    'title' => $title ?: null,
                    'description' => $desc ?: null,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('mission_vision_items');
    }

    private function readContent(PageSection $section): array
    {
        if (class_exists(Section::class)) {
            $normalized = Section::with('contents')
                ->where('page_id', $section->page_id)
                ->where('key', 'mission_vision')
                ->first();
            if ($normalized) {
                $content = $normalized->toContentArray();
                if ($content !== []) {
                    return $content;
                }
            }
        }

        $content = (array) ($section->content ?? []);
        if ($content !== []) {
            return $content;
        }

        $raw = DB::table('page_sections')->where('id', $section->id)->value('content');
        if (is_string($raw) && trim($raw) !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                return $decoded;
            }
        }

        return [];
    }
};
