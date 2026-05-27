<?php

use App\Models\FaqSectionSetting;
use App\Models\PageSection;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        if (! class_exists(FaqSectionSetting::class) || ! class_exists(PageSection::class)) {
            return;
        }

        FaqSectionSetting::query()
            ->with('pageSection.page')
            ->get()
            ->each(function (FaqSectionSetting $setting) {
                $pageSlug = $setting->pageSection?->page?->slug;
                $updates = [];

                if (trim((string) ($setting->label ?? '')) === '') {
                    $updates['label'] = 'FAQ';
                }
                if (trim((string) ($setting->title ?? '')) === '') {
                    $updates['title'] = 'Find what you want to know';
                }
                if (trim((string) ($setting->image_path ?? '')) === '') {
                    $updates['image_path'] = match ($pageSlug) {
                        'about-us', 'services' => '/images/girl.png',
                        default => '/images/faq.png',
                    };
                }

                if ($updates !== []) {
                    $setting->update($updates);
                }
            });
    }

    public function down(): void
    {
        // Non-destructive backfill only.
    }
};
