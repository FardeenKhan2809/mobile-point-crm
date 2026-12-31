<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Automation extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'name', 'trigger_event', 'channel', 'lead_days', 'enabled', 'sent_count', 'body',
    ];

    protected $casts = [
        'enabled' => 'boolean',
        'lead_days' => 'integer',
        'sent_count' => 'integer',
    ];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'trig' => $this->trigger_event,
            'ch' => $this->channel,
            'lead' => (int) $this->lead_days,
            'on' => (bool) $this->enabled,
            'sentCount' => (int) $this->sent_count,
            'body' => $this->body,
        ];
    }
}
