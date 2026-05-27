<?php

use App\Models\Page;
use App\Models\PageSection;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    private function defaultChannels(): array
    {
        return [
            ['name' => 'Thaaitv', 'category' => 'tamil', 'image' => ''],
            ['name' => 'Star Vijay TV', 'category' => 'tamil', 'image' => ''],
            ['name' => 'Star Vijay HD', 'category' => 'tamil', 'image' => ''],
            ['name' => 'Star Vijay Europe', 'category' => 'tamil', 'image' => ''],
            ['name' => 'Vijay Super', 'category' => 'tamil', 'image' => ''],
            ['name' => 'Zee Tamil', 'category' => 'tamil', 'image' => ''],
            ['name' => 'Sun TV', 'category' => 'tamil', 'image' => ''],
            ['name' => 'Sports 1 HD', 'category' => 'sports', 'image' => ''],
            ['name' => 'Sports 2', 'category' => 'sports', 'image' => ''],
            ['name' => 'Kids Channel', 'category' => 'kids', 'image' => ''],
            ['name' => 'Sinhala TV', 'category' => 'sinhala', 'image' => ''],
            ['name' => 'Religion Channel', 'category' => 'religion', 'image' => ''],
        ];
    }

    public function up(): void
    {
        $page = Page::where('slug', 'channel-list')->first();
        if (!$page) {
            return;
        }

        $section = PageSection::where('page_id', $page->id)->where('key', 'sidebar')->first();
        if (!$section) {
            return;
        }

        $content = $section->content ?? [];
        $channels = $content['channels'] ?? [];
        if (is_array($channels) && count($channels) > 0) {
            return; // already has channels, do not overwrite
        }

        $content['channels'] = $this->defaultChannels();
        $section->update(['content' => $content]);
    }

    public function down(): void
    {
        $page = Page::where('slug', 'channel-list')->first();
        if (!$page) {
            return;
        }

        $section = PageSection::where('page_id', $page->id)->where('key', 'sidebar')->first();
        if (!$section) {
            return;
        }

        $content = $section->content ?? [];
        unset($content['channels']);
        $section->update(['content' => $content]);
    }
};
