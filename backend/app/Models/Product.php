<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'brand', 'model', 'name', 'capacity', 'star', 'inv_type', 'condenser', 'gas', 'warranty',
    ];

    public function units()
    {
        return $this->hasMany(ProductUnit::class, 'product_id');
    }

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'brand' => $this->brand,
            'model' => $this->model,
            'name' => $this->name,
            'capacity' => $this->capacity ?? '',
            'star' => $this->star ?? '',
            'invType' => $this->inv_type ?? '',
            'condenser' => $this->condenser ?? '',
            'gas' => $this->gas ?? '',
            'warranty' => $this->warranty ?? '',
            'units' => [],
        ];
    }
}
