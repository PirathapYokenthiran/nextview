<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactCardLine extends Model
{
    protected $fillable = [
        'contact_card_id',
        'line_text',
        'sort_order',
    ];

    public function contactCard()
    {
        return $this->belongsTo(ContactCard::class);
    }
}
