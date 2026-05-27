<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Page;
use App\Models\Setting;
use App\Models\Popup;
use App\Models\Channel;
use App\Models\SectionContent;
use App\Models\User;
use Carbon\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function index(): Response
    {
        $messages = ContactMessage::query();
        $now = Carbon::now();

        $messagesPerDay = ContactMessage::selectRaw('DATE(created_at) as date, COUNT(*) as count')
            ->where('created_at', '>=', $now->copy()->subDays(6)->startOfDay())
            ->groupBy('date')
            ->orderBy('date')
            ->get()
            ->map(fn ($row) => [
                'date' => $row->date,
                'count' => (int) $row->count,
            ]);

        $usersPerDay = User::selectRaw('DATE(created_at) as date, COUNT(*) as count')
            ->where('created_at', '>=', $now->copy()->subDays(6)->startOfDay())
            ->groupBy('date')
            ->orderBy('date')
            ->get()
            ->map(fn ($row) => [
                'date' => $row->date,
                'count' => (int) $row->count,
            ]);

        $pageSections = Page::withCount('sections')
            ->orderByDesc('sections_count')
            ->limit(5)
            ->get(['id', 'title'])
            ->map(fn ($page) => [
                'title' => $page->title,
                'sections' => (int) $page->sections_count,
            ]);

        // Contact messages breakdown (read vs unread)
        $totalMessages = (int) $messages->count();
        $unreadMessages = (int) $messages->where('is_read', false)->count();
        $readMessages = max(0, $totalMessages - $unreadMessages);

        // Popups by type (active only)
        $popupsByType = Popup::selectRaw('popup_type, COUNT(*) as count')
            ->where('status', true)
            ->groupBy('popup_type')
            ->get()
            ->map(fn ($row) => [
                'type' => $row->popup_type,
                'label' => Popup::typeLabels()[$row->popup_type] ?? $row->popup_type,
                'count' => (int) $row->count,
            ]);

        // Channels per category (join channels + sidebar_menus, compatible with ONLY_FULL_GROUP_BY)
        $channelsPerCategory = Channel::selectRaw('sidebar_menus.menu_id as category, sidebar_menus.label as label, sidebar_menus.sort_order as sort_order, COUNT(channels.id) as count')
            ->join('sidebar_menus', 'sidebar_menus.id', '=', 'channels.sidebar_menu_id')
            ->groupBy('sidebar_menus.menu_id', 'sidebar_menus.label', 'sidebar_menus.sort_order')
            ->orderBy('sidebar_menus.sort_order')
            ->get()
            ->map(fn ($row) => [
                'category' => $row->category,
                'label' => $row->label,
                'count' => (int) $row->count,
            ]);

        // --- Page health overview (per-page sections + last updated) ---
        $pageHealth = Page::withCount('genericSections')
            ->orderBy('title')
            ->get(['id', 'title', 'slug', 'updated_at'])
            ->map(fn (Page $page) => [
                'id' => $page->id,
                'title' => $page->title,
                'slug' => $page->slug,
                'sections' => (int) ($page->generic_sections_count ?? 0),
                'last_updated_at' => optional($page->updated_at)->toDateTimeString(),
            ]);

        // --- Content issues checker (buttons without links, popups/channels issues) ---
        $buttonTextRows = SectionContent::where('name', 'button_text')
            ->whereNotNull('value')
            ->where('value', '!=', '')
            ->limit(100)
            ->get();

        $buttonsWithoutLinks = [];
        if ($buttonTextRows->isNotEmpty()) {
            $sectionIds = $buttonTextRows->pluck('section_id')->unique()->all();
            $linkRows = SectionContent::whereIn('section_id', $sectionIds)
                ->where('name', 'button_link')
                ->get()
                ->groupBy('section_id');

            foreach ($buttonTextRows as $row) {
                $linksForSection = $linkRows[$row->section_id] ?? collect();
                $hasValidLink = $linksForSection->contains(function (SectionContent $c) {
                    $value = $c->value ?? '';
                    return $value !== '' && strtolower((string) $value) !== 'null';
                });

                if (! $hasValidLink) {
                    $buttonsWithoutLinks[] = [
                        'section_id' => $row->section_id,
                        'button_text' => $row->value,
                    ];
                }
            }
        }

        $popupsMissingImage = Popup::where(function ($q) {
                $q->whereNull('image')
                    ->orWhere('image', '')
                    ->orWhere('image', 'null');
            })
            ->count();

        $channelsMissingImage = Channel::where(function ($q) {
                $q->whereNull('image')
                    ->orWhere('image', '')
                    ->orWhere('image', 'null');
            })
            ->count();

        $channelsWithoutCategory = Channel::whereNull('sidebar_menu_id')->count();

        $contentIssues = [
            'totals' => [
                'buttons_without_links' => count($buttonsWithoutLinks),
                'popups_missing_image' => $popupsMissingImage,
                'channels_missing_image' => $channelsMissingImage,
                'channels_without_category' => $channelsWithoutCategory,
            ],
        ];

        // --- Popup schedule timeline & coverage by page ---
        $popupTimeline = Popup::orderBy('start_date')
            ->get(['id', 'title', 'popup_type', 'start_date', 'end_date', 'status'])
            ->map(fn (Popup $popup) => [
                'id' => $popup->id,
                'title' => $popup->title,
                'type' => $popup->popup_type,
                'start_date' => optional($popup->start_date)->toDateString(),
                'end_date' => optional($popup->end_date)->toDateString(),
                'status' => (bool) $popup->status,
            ]);

        $popupCoverageByPage = [];
        $allPopups = Popup::where('status', true)->get(['id', 'title', 'show_on_pages']);
        if ($allPopups->isNotEmpty()) {
            $pageCounts = [];
            foreach ($allPopups as $popup) {
                $pages = (array) ($popup->show_on_pages ?? []);
                foreach ($pages as $slug) {
                    if (! is_string($slug) || $slug === '') {
                        continue;
                    }
                    $pageCounts[$slug] = ($pageCounts[$slug] ?? 0) + 1;
                }
            }

            if (! empty($pageCounts)) {
                $slugs = array_keys($pageCounts);
                $pages = Page::whereIn('slug', $slugs)->get(['slug', 'title'])->keyBy('slug');

                foreach ($pageCounts as $slug => $count) {
                    $page = $pages[$slug] ?? null;
                    $popupCoverageByPage[] = [
                        'slug' => $slug,
                        'title' => $page?->title ?? ucfirst(str_replace('-', ' ', $slug)),
                        'count' => (int) $count,
                    ];
                }
            }
        }

        // --- Recent activity feed (simple combined list) ---
        $activities = collect();

        $recentPages = Page::orderByDesc('updated_at')->limit(5)->get(['id', 'title', 'slug', 'updated_at']);
        foreach ($recentPages as $page) {
            $activities->push([
                'type' => 'page',
                'label' => 'Page updated',
                'title' => $page->title,
                'slug' => $page->slug,
                'time' => optional($page->updated_at)->toDateTimeString(),
            ]);
        }

        $recentPopups = Popup::orderByDesc('updated_at')->limit(5)->get(['id', 'title', 'updated_at']);
        foreach ($recentPopups as $popup) {
            $activities->push([
                'type' => 'popup',
                'label' => 'Popup changed',
                'title' => $popup->title,
                'time' => optional($popup->updated_at)->toDateTimeString(),
            ]);
        }

        $recentMessages = ContactMessage::orderByDesc('created_at')->limit(5)->get(['id', 'name', 'created_at', 'is_read']);
        foreach ($recentMessages as $message) {
            $activities->push([
                'type' => 'message',
                'label' => $message->is_read ? 'Message read' : 'New message',
                'title' => $message->name,
                'time' => optional($message->created_at)->toDateTimeString(),
            ]);
        }

        $activityFeed = $activities
            ->sortByDesc('time')
            ->values()
            ->take(10);

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'pages' => Page::count(),
                'messages' => $totalMessages,
                'unreadMessages' => $unreadMessages,
            ],
            'settings' => Setting::where('group', 'general')->pluck('value', 'key'),
            'charts' => [
                'messagesPerDay' => $messagesPerDay,
                'usersPerDay' => $usersPerDay,
                'pageSections' => $pageSections,
                'messagesStatus' => [
                    ['label' => 'Read', 'count' => $readMessages],
                    ['label' => 'Unread', 'count' => $unreadMessages],
                ],
                'popupsByType' => $popupsByType,
                'channelsPerCategory' => $channelsPerCategory,
            ],
            'pageHealth' => $pageHealth,
            'contentIssues' => $contentIssues,
            'popupTimeline' => $popupTimeline,
            'popupCoverageByPage' => $popupCoverageByPage,
            'activity' => $activityFeed,
        ]);
    }
}
