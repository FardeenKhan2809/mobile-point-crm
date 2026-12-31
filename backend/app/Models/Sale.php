<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Sale extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'invoice_id', 'customer_id', 'cust_name', 'cust_phone', 'cust_alt_phone',
        'cust_address', 'cust_landmark', 'cust_locality', 'cust_pincode',
        'product_id', 'catalog_model_id', 'brand', 'model', 'serial_number', 'quantity',
        'sale_date', 'shop_name', 'install_date',
        'srv1_date', 'srv1_status', 'srv1_done_date', 'srv1_reminded_at', 'srv1_feedback_sent_at', 'srv1_confirmed',
        'srv2_date', 'srv2_status', 'srv2_done_date', 'srv2_reminded_at', 'srv2_feedback_sent_at', 'srv2_confirmed',
        'technician', 'notes',
    ];

    protected $casts = [
        'quantity' => 'integer',
        'sale_date' => 'date:Y-m-d',
        'install_date' => 'date:Y-m-d',
        'srv1_date' => 'date:Y-m-d',
        'srv1_done_date' => 'date:Y-m-d',
        'srv1_reminded_at' => 'datetime',
        'srv1_feedback_sent_at' => 'datetime',
        'srv1_confirmed' => 'boolean',
        'srv2_date' => 'date:Y-m-d',
        'srv2_done_date' => 'date:Y-m-d',
        'srv2_reminded_at' => 'datetime',
        'srv2_feedback_sent_at' => 'datetime',
        'srv2_confirmed' => 'boolean',
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class, 'customer_id');
    }

    public function catalogModel()
    {
        return $this->belongsTo(AcCatalogModel::class, 'catalog_model_id');
    }

    public function product()
    {
        return $this->belongsTo(Product::class, 'product_id');
    }

    public function images()
    {
        return $this->hasMany(SaleImage::class, 'sale_id');
    }

    public function reviews()
    {
        return $this->hasMany(ServiceReview::class, 'sale_id');
    }

    public function invoice()
    {
        return $this->hasOne(Invoice::class, 'sale_id');
    }

    public function toFrontendArray(): array
    {
        $imgs = $this->relationLoaded('images') ? $this->images : $this->images()->get();
        $reviews = $this->relationLoaded('reviews') ? $this->reviews : $this->reviews()->get();
        return [
            'id' => $this->id,
            'invId' => $this->invoice_id ?? '',
            'cid' => $this->customer_id ?? '',
            'custName' => $this->cust_name,
            'custPhone' => $this->cust_phone ?? '',
            'custAltPhone' => $this->cust_alt_phone ?? '',
            'custAddress' => $this->cust_address ?? '',
            'custLandmark' => $this->cust_landmark ?? '',
            'custLocality' => $this->cust_locality ?? '',
            'custPincode' => $this->cust_pincode ?? '',
            'pid' => $this->product_id ?? '',
            'catalogModelId' => $this->catalog_model_id,
            'brand' => $this->brand,
            'model' => $this->model,
            'sn' => $this->serial_number,
            'quantity' => (int) ($this->quantity ?? 1),
            'date' => optional($this->sale_date)->format('Y-m-d') ?? '',
            'shopName' => $this->shop_name ?? '',
            'installDate' => optional($this->install_date)->format('Y-m-d') ?? '',
            'srv1Date' => optional($this->srv1_date)->format('Y-m-d') ?? '',
            'srv1Status' => $this->srv1_status ?? 'Upcoming',
            'srv1DoneDate' => optional($this->srv1_done_date)->format('Y-m-d') ?? '',
            'srv1RemindedAt' => optional($this->srv1_reminded_at)->toIso8601String(),
            'srv1FeedbackSentAt' => optional($this->srv1_feedback_sent_at)->toIso8601String(),
            'srv1Confirmed' => $this->srv1_confirmed,
            'srv2Date' => optional($this->srv2_date)->format('Y-m-d') ?? '',
            'srv2Status' => $this->srv2_status ?? 'Upcoming',
            'srv2DoneDate' => optional($this->srv2_done_date)->format('Y-m-d') ?? '',
            'srv2RemindedAt' => optional($this->srv2_reminded_at)->toIso8601String(),
            'srv2FeedbackSentAt' => optional($this->srv2_feedback_sent_at)->toIso8601String(),
            'srv2Confirmed' => $this->srv2_confirmed,
            'reviews' => $reviews->map->toFrontendArray()->values()->all(),
            'technician' => $this->technician ?? '',
            'images' => $imgs->map(fn ($img) => [
                'id' => $img->id,
                'name' => $img->original_name ?: basename($img->path),
                'url' => asset('storage/' . ltrim($img->path, '/')),
            ])->values()->all(),
            'notes' => $this->notes ?? '',
        ];
    }
}
