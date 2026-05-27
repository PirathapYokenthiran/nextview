<?php

use App\Models\MissionVision;
use App\Models\Page;
use App\Models\PageSection;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('mission_visions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained()->cascadeOnDelete();
            $table->string('mission_label')->nullable();
            $table->string('mission_title')->nullable();
            $table->string('mission_image')->nullable();
            $table->string('vision_label')->nullable();
            $table->string('vision_title')->nullable();
            $table->string('vision_image')->nullable();
            $table->string('button_text')->nullable();
            $table->string('button_url')->nullable();
            $table->timestamps();
        });

        // Backfill from existing JSON content for About Us page sections
        if (!class_exists(Page::class) || !class_exists(PageSection::class) || !class_exists(MissionVision::class)) {
            return;
        }

        $aboutPage = Page::where('slug', 'about-us')->first();
        if (!$aboutPage) {
            return;
        }

        $sections = PageSection::where('page_id', $aboutPage->id)
            ->where('key', 'mission_vision')
            ->get();

        foreach ($sections as $section) {
            $content = (array) ($section->content ?? []);

            MissionVision::updateOrCreate(
                ['page_section_id' => $section->id],
                [
                    'mission_label' => $content['missionLabel'] ?? null,
                    'mission_title' => $content['missionTitle'] ?? null,
                    'mission_image' => $content['missionImage'] ?? null,
                    'vision_label' => $content['visionLabel'] ?? null,
                    'vision_title' => $content['visionTitle'] ?? null,
                    'vision_image' => $content['visionImage'] ?? null,
                    'button_text' => $content['ctaText'] ?? $content['linkText'] ?? null,
                    'button_url' => $content['ctaUrl'] ?? $content['linkUrl'] ?? null,
                ]
            );
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('mission_visions');
    }
};

