<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('popups')) {
            return;
        }

        Schema::table('popups', function (Blueprint $table) {
            // Ensure the new columns we actually use exist
            if (!Schema::hasColumn('popups', 'popup_type') && Schema::hasColumn('popups', 'type')) {
                $table->renameColumn('type', 'popup_type');
            }
            if (!Schema::hasColumn('popups', 'message') && Schema::hasColumn('popups', 'content')) {
                $table->renameColumn('content', 'message');
            }
            if (!Schema::hasColumn('popups', 'image') && Schema::hasColumn('popups', 'image_url')) {
                $table->renameColumn('image_url', 'image');
            }
            if (!Schema::hasColumn('popups', 'button_text') && Schema::hasColumn('popups', 'link_text')) {
                $table->renameColumn('link_text', 'button_text');
            }
            if (!Schema::hasColumn('popups', 'button_link') && Schema::hasColumn('popups', 'link_url')) {
                $table->renameColumn('link_url', 'button_link');
            }
            if (!Schema::hasColumn('popups', 'position') && Schema::hasColumn('popups', 'order')) {
                $table->renameColumn('order', 'position');
            }
            if (!Schema::hasColumn('popups', 'show_on_pages')) {
                $table->string('show_on_pages')->nullable()->after('position');
            }
            if (!Schema::hasColumn('popups', 'start_date')) {
                $table->date('start_date')->nullable()->after('show_on_pages');
            }
            if (!Schema::hasColumn('popups', 'end_date')) {
                $table->date('end_date')->nullable()->after('start_date');
            }
            if (!Schema::hasColumn('popups', 'status') && Schema::hasColumn('popups', 'is_active')) {
                $table->boolean('status')->default(true)->after('end_date');
            } elseif (!Schema::hasColumn('popups', 'status')) {
                $table->boolean('status')->default(true)->after('end_date');
            }
        });

        // Backfill new columns from old ones where possible
        if (Schema::hasColumn('popups', 'start_date') && Schema::hasColumn('popups', 'starts_at')) {
            DB::table('popups')
                ->whereNull('start_date')
                ->update(['start_date' => DB::raw('DATE(starts_at)')]);
        }

        if (Schema::hasColumn('popups', 'end_date') && Schema::hasColumn('popups', 'ends_at')) {
            DB::table('popups')
                ->whereNull('end_date')
                ->update(['end_date' => DB::raw('DATE(ends_at)')]);
        }

        if (Schema::hasColumn('popups', 'status') && Schema::hasColumn('popups', 'is_active')) {
            DB::table('popups')
                ->whereNull('status')
                ->update(['status' => DB::raw('is_active')]);
        }

        if (Schema::hasColumn('popups', 'position') && Schema::hasColumn('popups', 'order')) {
            DB::table('popups')
                ->whereNull('position')
                ->update(['position' => DB::raw('`order`')]);
        }
    }

    public function down(): void
    {
        // No-op: we don't safely revert renames/backfill automatically
    }
};

