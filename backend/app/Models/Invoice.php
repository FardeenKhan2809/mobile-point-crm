<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Invoice extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'sale_id', 'customer_id', 'invoice_date', 'shop_name', 'brand', 'model',
        'serial_number', 'payment_method', 'srv1_date', 'srv2_date',
    ];

    protected $casts = [
        'invoice_date' => 'date:Y-m-d',
        'srv1_date' => 'date:Y-m-d',
        'srv2_date' => 'date:Y-m-d',
    ];

    public function toFrontendArray(): array
    {
        return [
            'id' => $this->id,
            'saleId' => $this->sale_id ?? '',
            'cid' => $this->customer_id ?? '',
            'date' => optional($this->invoice_date)->format('Y-m-d') ?? '',
            'shopName' => $this->shop_name ?? '',
            'brand' => $this->brand,
            'model' => $this->model,
            'sn' => $this->serial_number,
            'pay' => $this->payment_method ?? 'UPI',
            'srv1Date' => optional($this->srv1_date)->format('Y-m-d') ?? '',
            'srv2Date' => optional($this->srv2_date)->format('Y-m-d') ?? '',
        ];
    }
}
