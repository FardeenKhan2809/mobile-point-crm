<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StoreSetting extends Model
{
    protected $fillable = [
        'theme', 'store_name', 'branches', 'address', 'phone', 'email', 'gstin',
        'srv1_days', 'srv2_days', 'lead_days',
    ];

    public function toFrontendArray(): array
    {
        return [
            'theme' => $this->theme ?? 'light',
            'store' => $this->store_name ?? 'Mobile Point AC Care',
            'branches' => $this->branches ?? '',
            'addr' => $this->address ?? '',
            'phone' => $this->phone ?? '',
            'email' => $this->email ?? '',
            'gstin' => $this->gstin ?? '',
            'srv1Days' => (int) ($this->srv1_days ?? 120),
            'srv2Days' => (int) ($this->srv2_days ?? 330),
            'leadDays' => (int) ($this->lead_days ?? 14),
        ];
    }
}
