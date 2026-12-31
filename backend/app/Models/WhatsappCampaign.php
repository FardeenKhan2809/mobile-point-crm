<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WhatsappCampaign extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'name', 'template_id', 'template_name', 'audience',
        'sent_count', 'delivered_count', 'read_count', 'reply_count', 'status', 'created_label',
    ];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'tplId' => $this->template_id ?? '',
            'tplName' => $this->template_name ?? '',
            'audience' => $this->audience ?? '',
            'sentCount' => (int) $this->sent_count,
            'deliveredCount' => (int) $this->delivered_count,
            'readCount' => (int) $this->read_count,
            'replyCount' => (int) $this->reply_count,
            'createdAt' => $this->created_label ?: optional($this->created_at)->format('Y-m-d h:i A'),
            'status' => $this->status,
        ];
    }
}
