<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServiceReview extends Model
{
    protected $fillable = [
        'sale_id',
        'customer_id',
        'service_number',
        'service_done',
        'rating',
        'comment',
        'channel',
        'replied_at',
    ];

    protected $casts = [
        'service_number' => 'integer',
        'service_done' => 'boolean',
        'rating' => 'integer',
        'replied_at' => 'datetime',
    ];

    public function sale()
    {
        return $this->belongsTo(Sale::class, 'sale_id');
    }

    public function customer()
    {
        return $this->belongsTo(Customer::class, 'customer_id');
    }

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'saleId' => $this->sale_id,
            'cid' => $this->customer_id ?? '',
            'serviceNumber' => (int) $this->service_number,
            'serviceDone' => $this->service_done,
            'rating' => $this->rating !== null ? (int) $this->rating : null,
            'comment' => $this->comment ?? '',
            'channel' => $this->channel ?? 'WhatsApp',
            'repliedAt' => optional($this->replied_at)->toIso8601String(),
        ];
    }
}
