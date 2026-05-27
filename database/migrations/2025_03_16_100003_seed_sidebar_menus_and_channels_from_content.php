<?php

use App\Models\Channel;
use App\Models\Page;
use App\Models\PageSection;
use App\Models\SidebarMenu;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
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
        $categories = $content['categories'] ?? [];
        $channelsData = $content['channels'] ?? [];

        if (empty($categories) && empty($channelsData)) {
            return;
        }

        $menuIdToModel = [];

        foreach ($categories as $index => $cat) {
            if (!is_array($cat)) {
                continue;
            }
            $id = isset($cat['id']) ? trim((string) $cat['id']) : '';
            $label = isset($cat['label']) ? trim((string) $cat['label']) : '';
            if ($id === '' && $label !== '') {
                $id = \Illuminate\Support\Str::slug($label, '_');
            }
            if ($id === '') {
                continue;
            }
            if ($label === '') {
                $label = $id;
            }
            $menu = SidebarMenu::create([
                'page_section_id' => $section->id,
                'menu_id' => $id,
                'label' => $label,
                'sort_order' => $index,
            ]);
            $menuIdToModel[$id] = $menu->id;
        }

        foreach ($channelsData as $index => $ch) {
            if (!is_array($ch)) {
                continue;
            }
            $name = isset($ch['name']) ? trim((string) $ch['name']) : '';
            $category = isset($ch['category']) ? trim((string) $ch['category']) : 'tamil';
            $image = isset($ch['image']) ? trim((string) $ch['image']) : '';
            if ($name === '') {
                continue;
            }
            $sidebarMenuId = $menuIdToModel[$category] ?? null;
            if ($sidebarMenuId === null) {
                $menu = SidebarMenu::where('page_section_id', $section->id)->where('menu_id', $category)->first();
                $sidebarMenuId = $menu ? $menu->id : null;
            }
            if ($sidebarMenuId === null && !empty($menuIdToModel)) {
                $sidebarMenuId = reset($menuIdToModel);
            }
            if ($sidebarMenuId === null) {
                continue;
            }
            Channel::create([
                'page_section_id' => $section->id,
                'sidebar_menu_id' => $sidebarMenuId,
                'name' => $name,
                'image' => $image !== '' ? $image : null,
                'sort_order' => $index,
            ]);
        }
    }

    public function down(): void
    {
        $page = Page::where('slug', 'channel-list')->first();
        if (!$page) {
            return;
        }
        $section = PageSection::where('page_id', $page->id)->where('key', 'sidebar')->first();
        if ($section) {
            Channel::where('page_section_id', $section->id)->delete();
            SidebarMenu::where('page_section_id', $section->id)->delete();
        }
    }
};
