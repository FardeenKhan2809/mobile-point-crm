<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WhatsappMessage extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'customer_id', 'sale_id', 'channel', 'template_name', 'recipient_phone',
        'sent_date', 'status', 'provider_message_id', 'mode', 'body',
    ];

    protected $casts = [
        'sent_date' => 'date:Y-m-d',
    ];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'cid' => $this->customer_id ?? '',
            'saleId' => $this->sale_id ?? '',
            'ch' => $this->channel,
            'tpl' => $this->template_name ?? '',
            'time' => optional($this->sent_date)->format('Y-m-d') ?? optional($this->created_at)->format('Y-m-d'),
            'status' => $this->status,
            'mode' => $this->mode,
            'text' => $this->body,
        ];
    }
}
