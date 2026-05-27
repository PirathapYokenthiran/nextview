<?php

use App\Models\Page;
use App\Models\PageSection;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('channel_list_header_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('main_title', 255)->nullable();
            $table->string('subtitle', 500)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        Schema::create('channel_list_sidebar_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('brand_subtitle', 255)->nullable();
            $table->string('browse_label', 255)->nullable();
            $table->string('categories_label', 255)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        if (! class_exists(Page::class) || ! class_exists(PageSection::class)) {
            return;
        }

        $page = Page::where('slug', 'channel-list')->first();
        if (! $page) {
            return;
        }

        $headerSection = PageSection::where('page_id', $page->id)->where('key', 'header')->first();
        if ($headerSection) {
            $content = (array) ($headerSection->content ?? []);
            $mainTitle = trim((string) ($content['mainTitle'] ?? $content['titleLine1'] ?? $content['title'] ?? ''));
            $subtitle = trim((string) ($content['subtitle'] ?? ''));
            DB::table('channel_list_header_settings')->insert([
                'page_section_id' => $headerSection->id,
                'main_title' => $mainTitle !== '' ? $mainTitle : null,
                'subtitle' => $subtitle !== '' ? $subtitle : null,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        $sidebarSection = PageSection::where('page_id', $page->id)->where('key', 'sidebar')->first();
        if ($sidebarSection) {
            $content = (array) ($sidebarSection->content ?? []);
            $brandSubtitle = trim((string) ($content['brandSubtitle'] ?? ''));
            $browseLabel = trim((string) ($content['browseLabel'] ?? ''));
            $categoriesLabel = trim((string) ($content['categoriesLabel'] ?? ''));
            DB::table('channel_list_sidebar_settings')->insert([
                'page_section_id' => $sidebarSection->id,
                'brand_subtitle' => $brandSubtitle !== '' ? $brandSubtitle : null,
                'browse_label' => $browseLabel !== '' ? $browseLabel : null,
                'categories_label' => $categoriesLabel !== '' ? $categoriesLabel : null,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('channel_list_sidebar_settings');
        Schema::dropIfExists('channel_list_header_settings');
    }
};
