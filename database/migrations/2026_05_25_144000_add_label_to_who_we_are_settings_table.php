<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('who_we_are_settings', function (Blueprint $table) {
            if (! Schema::hasColumn('who_we_are_settings', 'label')) {
                $table->string('label')->nullable()->after('page_section_id');
            }
        });

        $rows = DB::table('page_sections')
            ->where('key', 'who_we_are')
            ->select('id', 'content')
            ->get();

        foreach ($rows as $row) {
            $raw = $row->content;
            $content = [];
            if (is_string($raw) && trim($raw) !== '') {
                $decoded = json_decode($raw, true);
                if (is_array($decoded)) {
                    $content = $decoded;
                }
            } elseif (is_array($raw)) {
                $content = $raw;
            } elseif (is_object($raw)) {
                $content = (array) $raw;
            }

            $label = trim((string) ($content['label'] ?? ($content['name'] ?? '')));
            if ($label !== '') {
                DB::table('who_we_are_settings')
                    ->where('page_section_id', $row->id)
                    ->update([
                        'label' => $label,
                        'updated_at' => now(),
                    ]);
            }
        }
    }

    public function down(): void
    {
        Schema::table('who_we_are_settings', function (Blueprint $table) {
            if (Schema::hasColumn('who_we_are_settings', 'label')) {
                $table->dropColumn('label');
            }
        });
    }
};

