<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Section extends Model
{
    protected $fillable = [
        'page_id',
        'key',
        'order',
    ];

    public function page()
    {
        return $this->belongsTo(Page::class);
    }

    public function contents()
    {
        return $this->hasMany(SectionContent::class);
    }

    /**
     * Build an associative array of content values keyed by name.
     *
     * For simple fields, you get scalar strings.
     * For JSON-encoded fields (type=json), you get decoded arrays.
     */
    public function toContentArray(): array
    {
        $content = [];
        foreach ($this->contents as $row) {
            if ($row->type === 'json') {
                $decoded = json_decode($row->value ?? '', true);
                $content[$row->name] = $decoded === null ? $row->value : $decoded;
            } else {
                $content[$row->name] = $row->value;
            }
        }

        return $content;
    }
}

