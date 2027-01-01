<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use App\Models\Invoice;
use App\Models\Product;
use App\Models\Sale;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function summary(): JsonResponse
    {
        $today = Carbon::today()->toDateString();
        $in14Days = Carbon::today()->addDays(14)->toDateString();

        $brandBreakdown = Sale::query()
            ->select('brand', DB::raw('COUNT(*) as units'))
            ->groupBy('brand')
            ->orderByDesc('units')
            ->get()
            ->map(fn ($row) => ['brand' => $row->brand, 'units' => (int) $row->units])
            ->values();

        $driver = DB::connection()->getDriverName();
        $monthExpr = match ($driver) {
            'sqlite' => "strftime('%Y-%m', sale_date)",
            'mysql', 'mariadb' => "DATE_FORMAT(sale_date, '%Y-%m')",
            default => "TO_CHAR(sale_date, 'YYYY-MM')",
        };

        $monthlyTrend = Sale::query()
            ->select(DB::raw("{$monthExpr} as ym"), DB::raw('COUNT(*) as units'))
            ->where('sale_date', '>=', Carbon::today()->subMonths(11)->startOfMonth()->toDateString())
            ->groupBy('ym')
            ->orderBy('ym')
            ->get()
            ->map(fn ($row) => ['ym' => $row->ym, 'units' => (int) $row->units])
            ->values();

        $srv1DueSoon = Sale::where('srv1_status', '!=', 'Done')
            ->whereBetween('srv1_date', [$today, $in14Days])
            ->count();
        $srv1Overdue = Sale::where('srv1_status', '!=', 'Done')
            ->where('srv1_date', '<', $today)
            ->count();
        $srv2DueSoon = Sale::where('srv2_status', '!=', 'Done')
            ->whereBetween('srv2_date', [$today, $in14Days])
            ->count();
        $srv2Overdue = Sale::where('srv2_status', '!=', 'Done')
            ->where('srv2_date', '<', $today)
            ->count();

        return response()->json([
            'counts' => [
                'customers' => Customer::count(),
                'activeCustomers' => Customer::where('active', true)->count(),
                'products' => Product::count(),
                'sales' => Sale::count(),
                'invoices' => Invoice::count(),
                'srv1DueSoon' => $srv1DueSoon,
                'srv1Overdue' => $srv1Overdue,
                'srv2DueSoon' => $srv2DueSoon,
                'srv2Overdue' => $srv2Overdue,
            ],
            'brandBreakdown' => $brandBreakdown,
            'monthlyTrend' => $monthlyTrend->values(),
        ]);
    }
}
