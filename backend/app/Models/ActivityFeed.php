<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ActivityFeed extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = ['id', 'title', 'time_label', 'category', 'target_path', 'user_id'];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            't' => $this->title,
            'time' => $this->time_label ?: ($this->created_at ? $this->created_at->diffForHumans() : 'Just now'),
            'k' => $this->category,
            'p' => $this->target_path ?? '',
        ];
    }
}
