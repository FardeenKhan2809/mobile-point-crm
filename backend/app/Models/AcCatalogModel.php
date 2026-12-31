<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AcCatalogModel extends Model
{
    protected $table = 'ac_catalog_models';

    protected $fillable = [
        'brand',
        'model',
        'source',
        'capacity',
        'capacity_ton',
        'star',
        'inv_type',
        'condenser',
        'gas',
        'warranty',
        'iseer',
        'annual_kwh',
        'approval_date',
        'valid_till',
        'family',
    ];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'brand' => $this->brand,
            'model' => $this->model,
            'source' => $this->source ?? 'bee',
            'capacity' => $this->capacity ?? '',
            'capacityTon' => $this->capacity_ton !== null ? (float) $this->capacity_ton : null,
            'star' => $this->star ?? '',
            'invType' => $this->inv_type ?? '',
            'condenser' => $this->condenser ?? '',
            'gas' => $this->gas ?? '',
            'warranty' => $this->warranty ?? '',
            'iseer' => $this->iseer !== null ? (float) $this->iseer : null,
            'annualKwh' => $this->annual_kwh !== null ? (float) $this->annual_kwh : null,
            'approvalDate' => $this->approval_date ?? '',
            'validTill' => $this->valid_till ?? '',
            'family' => $this->family ?? '',
        ];
    }
}
