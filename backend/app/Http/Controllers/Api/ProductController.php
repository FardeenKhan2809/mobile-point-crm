<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AcCatalogModel;
use App\Models\ActivityFeed;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Product::orderByDesc('created_at')->orderByDesc('id');

        if ($perPage = (int) $request->query('per_page', 0)) {
            $page = $query->paginate(min(max($perPage, 1), 100));
            return response()->json([
                'data' => collect($page->items())->map->toFrontendArray()->values(),
                'meta' => [
                    'current_page' => $page->currentPage(),
                    'last_page' => $page->lastPage(),
                    'per_page' => $page->perPage(),
                    'total' => $page->total(),
                ],
            ]);
        }

        return response()->json($query->get()->map->toFrontendArray()->values());
    }

    public function show(string $id): JsonResponse
    {
        $product = Product::findOrFail($id);
        return response()->json($product->toFrontendArray());
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'id' => ['nullable', 'string', 'max:32'],
            'brand' => ['required', 'string', 'max:80'],
            'model' => ['required', 'string', 'max:120'],
            'name' => ['nullable', 'string', 'max:255'],
            'capacity' => ['nullable', 'string', 'max:40'],
            'star' => ['nullable', 'string', 'max:40'],
            'invType' => ['nullable', 'string', 'max:60'],
            'condenser' => ['nullable', 'string', 'max:80'],
            'gas' => ['nullable', 'string', 'max:40'],
            'warranty' => ['nullable', 'string', 'max:255'],
        ]);

        $id = $data['id'] ?? $this->nextId();
        $product = Product::create([
            'id' => $id,
            'brand' => $data['brand'],
            'model' => $data['model'],
            'name' => !empty($data['name']) ? $data['name'] : trim("{$data['brand']} {$data['model']}"),
            'capacity' => $data['capacity'] ?? '',
            'star' => $data['star'] ?? '',
            'inv_type' => $data['invType'] ?? '',
            'condenser' => $data['condenser'] ?? '',
            'gas' => $data['gas'] ?? '',
            'warranty' => $data['warranty'] ?? '',
        ]);

        AcCatalogModel::firstOrCreate(
            ['brand' => trim($data['brand']), 'model' => trim($data['model'])],
            [
                'source' => 'custom',
                'capacity' => $data['capacity'] ?? null,
                'star' => $data['star'] ?? null,
                'inv_type' => $data['invType'] ?? null,
                'condenser' => $data['condenser'] ?? null,
                'gas' => $data['gas'] ?? null,
                'warranty' => $data['warranty'] ?? null,
            ]
        );
        Cache::forget('ac_catalog_brands');

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "AC model added: {$product->brand} {$product->model}",
            'time_label' => 'Just now',
            'category' => 'products',
            'target_path' => "products/{$product->id}",
            'user_id' => $request->user()?->id,
        ]);

        return response()->json($product->toFrontendArray(), 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $product = Product::findOrFail($id);
        $data = $request->validate([
            'brand' => ['sometimes', 'required', 'string', 'max:80'],
            'model' => ['sometimes', 'required', 'string', 'max:120'],
            'name' => ['nullable', 'string', 'max:255'],
            'capacity' => ['nullable', 'string', 'max:40'],
            'star' => ['nullable', 'string', 'max:40'],
            'invType' => ['nullable', 'string', 'max:60'],
            'condenser' => ['nullable', 'string', 'max:80'],
            'gas' => ['nullable', 'string', 'max:40'],
            'warranty' => ['nullable', 'string', 'max:255'],
        ]);

        $product->update([
            'brand' => $data['brand'] ?? $product->brand,
            'model' => $data['model'] ?? $product->model,
            'name' => array_key_exists('name', $data) ? ($data['name'] ?? $product->name) : $product->name,
            'capacity' => array_key_exists('capacity', $data) ? ($data['capacity'] ?? '') : $product->capacity,
            'star' => array_key_exists('star', $data) ? ($data['star'] ?? '') : $product->star,
            'inv_type' => array_key_exists('invType', $data) ? ($data['invType'] ?? '') : $product->inv_type,
            'condenser' => array_key_exists('condenser', $data) ? ($data['condenser'] ?? '') : $product->condenser,
            'gas' => array_key_exists('gas', $data) ? ($data['gas'] ?? '') : $product->gas,
            'warranty' => array_key_exists('warranty', $data) ? ($data['warranty'] ?? '') : $product->warranty,
        ]);

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "AC model updated: {$product->brand} {$product->model}",
            'time_label' => 'Just now',
            'category' => 'products',
            'target_path' => "products/{$product->id}",
            'user_id' => $request->user()?->id,
        ]);

        return response()->json($product->toFrontendArray());
    }

    public function addUnit(Request $request, string $id): JsonResponse
    {
        $product = Product::findOrFail($id);
        return response()->json($product->toFrontendArray());
    }

    public function deleteUnit(string $id, string $serial): JsonResponse
    {
        $product = Product::findOrFail($id);
        return response()->json($product->toFrontendArray());
    }

    public function destroy(Request $request, string $id): JsonResponse
    {
        $product = Product::findOrFail($id);
        $label = "{$product->brand} {$product->model}";
        $product->delete();

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "AC model deleted: {$label}",
            'time_label' => 'Just now',
            'category' => 'products',
            'target_path' => 'products',
            'user_id' => $request->user()?->id,
        ]);

        return response()->json(['deleted' => true, 'id' => $id]);
    }

    private function nextId(): string
    {
        $num = Product::count() + 1001;
        while (Product::where('id', "P{$num}")->exists()) {
            $num++;
        }
        return "P{$num}";
    }
}
