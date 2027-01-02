<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityFeed;
use App\Models\Automation;
use App\Models\Customer;
use App\Models\StoreSetting;
use App\Services\WhatsAppService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CustomerController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Customer::query();
        if ($search = trim((string) $request->query('q', ''))) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%")
                    ->orWhere('locality', 'like', "%{$search}%")
                    ->orWhere('pincode', 'like', "%{$search}%");
            });
        }
        $query->orderByDesc('created_at');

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
        $customer = Customer::findOrFail($id);
        return response()->json($customer->toFrontendArray());
    }

    public function store(Request $request, WhatsAppService $wa): JsonResponse
    {
        $data = $request->validate([
            'id' => ['nullable', 'string', 'max:32'],
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:40'],
            'altPhone' => ['nullable', 'string', 'max:40'],
            'address' => ['nullable', 'string'],
            'landmark' => ['nullable', 'string', 'max:255'],
            'locality' => ['nullable', 'string', 'max:120'],
            'pincode' => ['nullable', 'string', 'max:20'],
            'active' => ['nullable', 'boolean'],
        ]);

        $id = $data['id'] ?? $this->nextId();
        $customer = Customer::create([
            'id' => $id,
            'name' => $data['name'],
            'phone' => $data['phone'],
            'alt_phone' => $data['altPhone'] ?? '',
            'address' => $data['address'] ?? '',
            'landmark' => $data['landmark'] ?? '',
            'locality' => $data['locality'] ?? '',
            'pincode' => $data['pincode'] ?? '',
            'active' => $data['active'] ?? true,
        ]);

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "Customer registered: {$customer->name}",
            'time_label' => 'Just now',
            'category' => 'customers',
            'target_path' => "customers/{$customer->id}",
            'user_id' => $request->user()?->id,
        ]);

        $welcome = Automation::where('id', 'W1')->where('enabled', true)->first();
        if ($welcome) {
            $store = StoreSetting::first();
            $body = str_replace(
                ['{{name}}', '{{store}}', '{{phone}}'],
                [$customer->name, $store?->store_name ?? 'Mobile Point AC Care', $store?->phone ?? ''],
                $welcome->body
            );
            $wa->sendTextMessage($customer->phone, $body, $customer->id, null, $welcome->name);
            $welcome->increment('sent_count');
        }

        return response()->json($customer->toFrontendArray(), 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $customer = Customer::findOrFail($id);
        $data = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'phone' => ['sometimes', 'required', 'string', 'max:40'],
            'altPhone' => ['nullable', 'string', 'max:40'],
            'address' => ['nullable', 'string'],
            'landmark' => ['nullable', 'string', 'max:255'],
            'locality' => ['nullable', 'string', 'max:120'],
            'pincode' => ['nullable', 'string', 'max:20'],
            'active' => ['nullable', 'boolean'],
        ]);

        $customer->update([
            'name' => $data['name'] ?? $customer->name,
            'phone' => $data['phone'] ?? $customer->phone,
            'alt_phone' => array_key_exists('altPhone', $data) ? ($data['altPhone'] ?? '') : $customer->alt_phone,
            'address' => array_key_exists('address', $data) ? ($data['address'] ?? '') : $customer->address,
            'landmark' => array_key_exists('landmark', $data) ? ($data['landmark'] ?? '') : $customer->landmark,
            'locality' => array_key_exists('locality', $data) ? ($data['locality'] ?? '') : $customer->locality,
            'pincode' => array_key_exists('pincode', $data) ? ($data['pincode'] ?? '') : $customer->pincode,
            'active' => array_key_exists('active', $data) ? (bool) $data['active'] : $customer->active,
        ]);

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "Customer updated: {$customer->name}",
            'time_label' => 'Just now',
            'category' => 'customers',
            'target_path' => "customers/{$customer->id}",
            'user_id' => $request->user()?->id,
        ]);

        return response()->json($customer->toFrontendArray());
    }

    public function destroy(Request $request, string $id): JsonResponse
    {
        $customer = Customer::findOrFail($id);
        $name = $customer->name;
        $customer->delete();

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "Customer deleted: {$name}",
            'time_label' => 'Just now',
            'category' => 'customers',
            'target_path' => 'customers',
            'user_id' => $request->user()?->id,
        ]);

        return response()->json(['deleted' => true, 'id' => $id]);
    }

    private function nextId(): string
    {
        $num = Customer::count() + 101;
        while (Customer::where('id', "C{$num}")->exists()) {
            $num++;
        }
        return "C{$num}";
    }
}
