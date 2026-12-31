<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SaleImage extends Model
{
    protected $fillable = ['sale_id', 'path', 'original_name', 'mime_type', 'size'];

    public function sale()
    {
        return $this->belongsTo(Sale::class, 'sale_id');
    }
}
