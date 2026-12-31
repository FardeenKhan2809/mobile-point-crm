<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WhatsappTemplate extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'name', 'category', 'status', 'language', 'header', 'body', 'footer', 'buttons',
    ];

    protected $casts = [
        'buttons' => 'array',
    ];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'cat' => $this->category,
            'status' => $this->status,
            'lang' => $this->language,
            'header' => $this->header ?? '',
            'body' => $this->body,
            'footer' => $this->footer ?? '',
            'buttons' => $this->buttons ?? [],
        ];
    }
}
