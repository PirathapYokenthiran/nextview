<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('popups', function (Blueprint $table) {
            // Rename existing columns to match new announcement structure
            if (Schema::hasColumn('popups', 'content')) {
                $table->renameColumn('content', 'message');
            }
            if (Schema::hasColumn('popups', 'image_url')) {
                $table->renameColumn('image_url', 'image');
            }
            if (Schema::hasColumn('popups', 'link_text')) {
                $table->renameColumn('link_text', 'button_text');
            }
            if (Schema::hasColumn('popups', 'link_url')) {
                $table->renameColumn('link_url', 'button_link');
            }
            if (Schema::hasColumn('popups', 'type')) {
                $table->renameColumn('type', 'popup_type');
            }
            if (Schema::hasColumn('popups', 'order')) {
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
            if (!Schema::hasColumn('popups', 'status')) {
                $table->boolean('status')->default(true)->after('end_date');
            }
        });
    }

    public function down(): void
    {
        Schema::table('popups', function (Blueprint $table) {
            if (Schema::hasColumn('popups', 'message')) {
                $table->renameColumn('message', 'content');
            }
            if (Schema::hasColumn('popups', 'image')) {
                $table->renameColumn('image', 'image_url');
            }
            if (Schema::hasColumn('popups', 'button_text')) {
                $table->renameColumn('button_text', 'link_text');
            }
            if (Schema::hasColumn('popups', 'button_link')) {
                $table->renameColumn('button_link', 'link_url');
            }
            if (Schema::hasColumn('popups', 'popup_type')) {
                $table->renameColumn('popup_type', 'type');
            }
            if (Schema::hasColumn('popups', 'position')) {
                $table->renameColumn('position', 'order');
            }

            if (Schema::hasColumn('popups', 'show_on_pages')) {
                $table->dropColumn('show_on_pages');
            }
            if (Schema::hasColumn('popups', 'start_date')) {
                $table->dropColumn('start_date');
            }
            if (Schema::hasColumn('popups', 'end_date')) {
                $table->dropColumn('end_date');
            }
            if (Schema::hasColumn('popups', 'status')) {
                $table->dropColumn('status');
            }
        });
    }
};

