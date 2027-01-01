<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AcCatalogModel;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class CatalogController extends Controller
{
    public function brands(): JsonResponse
    {
        $brands = Cache::remember('ac_catalog_brands', 3600, function () {
            return DB::table('ac_catalog_models')
                ->select('brand', DB::raw('COUNT(*) as count'))
                ->groupBy('brand')
                ->orderBy('brand')
                ->get()
                ->map(fn ($r) => ['brand' => $r->brand, 'count' => (int) $r->count])
                ->values()
                ->all();
        });

        return response()->json(['brands' => $brands]);
    }

    public function models(Request $request): JsonResponse
    {
        $limit = min(max((int) $request->query('limit', 25), 1), 100);
        $page = max((int) $request->query('page', 1), 1);
        $query = AcCatalogModel::query();

        if ($brand = trim((string) $request->query('brand', ''))) {
            $query->where('brand', $brand);
        }
        if ($cap = trim((string) $request->query('capacity', ''))) {
            $query->where('capacity', 'like', "%{$cap}%");
        }
        if ($star = trim((string) $request->query('star', ''))) {
            $query->where('star', $star);
        }
        if ($invType = trim((string) $request->query('invType', ''))) {
            $query->where('inv_type', $invType);
        }
        if ($source = trim((string) $request->query('source', ''))) {
            $query->where('source', $source);
        }
        if ($search = trim((string) $request->query('q', ''))) {
            $query->where(function ($q) use ($search) {
                $q->where('model', 'like', "%{$search}%")
                    ->orWhere('brand', 'like', "%{$search}%")
                    ->orWhere('capacity', 'like', "%{$search}%");
            });
        }

        $total = (clone $query)->count();
        $offset = ($page - 1) * $limit;
        $items = $query->orderByDesc('source')->orderBy('brand')->orderBy('model')->offset($offset)->limit($limit)->get();

        return response()->json([
            'total' => $total,
            'page' => $page,
            'limit' => $limit,
            'lastPage' => max(1, (int) ceil($total / $limit)),
            'models' => $items->map->toFrontendArray()->values()->all(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'brand' => ['required', 'string', 'max:100'],
            'model' => ['required', 'string', 'max:160'],
            'capacity' => ['nullable', 'string', 'max:40'],
            'capacityTon' => ['nullable', 'numeric'],
            'star' => ['nullable', 'string', 'max:30'],
            'invType' => ['nullable', 'string', 'max:40'],
            'condenser' => ['nullable', 'string', 'max:80'],
            'gas' => ['nullable', 'string', 'max:40'],
            'warranty' => ['nullable', 'string', 'max:255'],
        ]);

        $entry = AcCatalogModel::firstOrCreate(
            [
                'brand' => trim($data['brand']),
                'model' => trim($data['model']),
            ],
            [
                'source' => 'custom',
                'capacity' => $data['capacity'] ?? null,
                'capacity_ton' => $data['capacityTon'] ?? null,
                'star' => $data['star'] ?? null,
                'inv_type' => $data['invType'] ?? null,
                'condenser' => $data['condenser'] ?? null,
                'gas' => $data['gas'] ?? null,
                'warranty' => $data['warranty'] ?? null,
            ]
        );

        Cache::forget('ac_catalog_brands');

        return response()->json($entry->toFrontendArray(), $entry->wasRecentlyCreated ? 201 : 200);
    }
}
