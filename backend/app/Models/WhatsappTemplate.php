<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WhatsappTemplate extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'name', 'category', 'status', 'language', 'header', 'body', 'footer', 'buttons', 'variable_map', 'event_key', 'is_active', 'lead_days',
    ];

    protected $casts = [
        'buttons' => 'array',
        'variable_map' => 'array',
        'is_active' => 'boolean',
        'lead_days' => 'integer',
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
            'variableMap' => $this->variable_map ?? [],
            'eventKey' => $this->event_key ?? '',
            'isActive' => (bool) $this->is_active,
            'leadDays' => $this->lead_days,
        ];
    }
}
