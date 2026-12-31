<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WhatsappSetting extends Model
{
    protected $fillable = [
        'connected', 'mode', 'endpoint', 'api_key', 'waba_id', 'phone_number_id',
        'phone', 'display_name', 'category', 'locality', 'verified', 'quality_rating',
        'daily_limit', 'status', 'last_sync_at',
    ];

    protected $casts = [
        'connected' => 'boolean',
        'verified' => 'boolean',
        'api_key' => 'encrypted',
        'last_sync_at' => 'datetime',
    ];

    public function toFrontendArray(): array
    {
        $key = $this->api_key;
        $masked = $key ? (substr($key, 0, 8) . str_repeat('•', max(0, strlen($key) - 12)) . substr($key, -4)) : '';
        return [
            'connected' => (bool) $this->connected,
            'mode' => $this->mode ?? config('services.whatsapp.mode', 'mock'),
            'endpoint' => $this->endpoint ?? 'https://graph.facebook.com/v19.0',
            'apiKey' => $masked,
            'hasApiKey' => !empty($key),
            'wabaId' => $this->waba_id ?? '',
            'phoneNumberId' => $this->phone_number_id ?? '',
            'phone' => $this->phone ?? '',
            'displayName' => $this->display_name ?? 'Mobile Point AC Care',
            'category' => $this->category ?? 'Air Conditioner Sales & Services',
            'locality' => $this->locality ?? '',
            'verified' => (bool) $this->verified,
            'qualityRating' => $this->quality_rating ?? 'HIGH',
            'dailyLimit' => $this->daily_limit ?? '10,000 / day (Tier 2)',
            'status' => $this->status ?? 'Active',
            'lastSync' => $this->last_sync_at ? $this->last_sync_at->diffForHumans() : 'Never',
        ];
    }
}
