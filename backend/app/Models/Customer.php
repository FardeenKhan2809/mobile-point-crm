<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'name', 'phone', 'alt_phone', 'address', 'landmark', 'locality', 'pincode', 'active',
    ];

    protected $casts = [
        'active' => 'boolean',
    ];

    public function sales()
    {
        return $this->hasMany(Sale::class, 'customer_id');
    }

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'phone' => $this->phone,
            'altPhone' => $this->alt_phone ?? '',
            'address' => $this->address ?? '',
            'landmark' => $this->landmark ?? '',
            'locality' => $this->locality ?? '',
            'pincode' => $this->pincode ?? '',
            'active' => (bool) $this->active,
        ];
    }
}
