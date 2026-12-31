<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ServiceReview;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    public function modelPerformance(): JsonResponse
    {
        $models = DB::table('sales')
            ->leftJoin('service_reviews', 'sales.id', '=', 'service_reviews.sale_id')
            ->select(
                'sales.brand',
                'sales.model',
                DB::raw('COUNT(DISTINCT sales.id) as sales_count'),
                DB::raw('SUM(COALESCE(sales.quantity, 1)) as units_sold'),
                DB::raw('ROUND(AVG(service_reviews.rating), 2) as avg_rating'),
                DB::raw('COUNT(service_reviews.rating) as review_count'),
                DB::raw('MAX(sales.sale_date) as last_sold_date')
            )
            ->groupBy('sales.brand', 'sales.model')
            ->orderByDesc('units_sold')
            ->get()
            ->map(fn ($r) => [
                'brand' => $r->brand,
                'model' => $r->model,
                'salesCount' => (int) $r->sales_count,
                'unitsSold' => (int) $r->units_sold,
                'avgRating' => $r->avg_rating !== null ? (float) $r->avg_rating : null,
                'reviewCount' => (int) $r->review_count,
                'lastSoldDate' => $r->last_sold_date,
            ])
            ->values()
            ->all();

        $brands = DB::table('sales')
            ->select(
                'brand',
                DB::raw('COUNT(*) as sales_count'),
                DB::raw('SUM(COALESCE(quantity, 1)) as units_sold')
            )
            ->groupBy('brand')
            ->orderByDesc('units_sold')
            ->get()
            ->map(fn ($r) => [
                'brand' => $r->brand,
                'salesCount' => (int) $r->sales_count,
                'unitsSold' => (int) $r->units_sold,
            ])
            ->values()
            ->all();

        return response()->json([
            'totalUnitsSold' => (int) DB::table('sales')->sum(DB::raw('COALESCE(quantity, 1)')),
            'totalReviews' => ServiceReview::whereNotNull('rating')->count(),
            'avgOverallRating' => ServiceReview::whereNotNull('rating')->avg('rating') !== null
                ? round((float) ServiceReview::whereNotNull('rating')->avg('rating'), 2)
                : null,
            'byModel' => $models,
            'byBrand' => $brands,
        ]);
    }
}
