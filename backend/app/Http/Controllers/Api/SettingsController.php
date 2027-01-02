<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityFeed;
use App\Models\NotificationRead;
use App\Models\StoreSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class SettingsController extends Controller
{
    public function show(): JsonResponse
    {
        $store = StoreSetting::firstOrCreate(['id' => 1]);
        return response()->json($store->toFrontendArray());
    }

    public function update(Request $request): JsonResponse
    {
        $store = StoreSetting::firstOrCreate(['id' => 1]);
        $data = $request->validate([
            'theme' => ['nullable', 'in:light,dark'],
            'store' => ['nullable', 'string', 'max:255'],
            'branches' => ['nullable', 'string'],
            'addr' => ['nullable', 'string'],
            'phone' => ['nullable', 'string', 'max:40'],
            'email' => ['nullable', 'email', 'max:255'],
            'gstin' => ['nullable', 'string', 'max:40'],
            'srv1Days' => ['nullable', 'integer', 'min:1', 'max:365'],
            'srv2Days' => ['nullable', 'integer', 'min:1', 'max:730'],
            'leadDays' => ['nullable', 'integer', 'min:0', 'max:90'],
        ]);

        $store->update([
            'theme' => $data['theme'] ?? $store->theme,
            'store_name' => $data['store'] ?? $store->store_name,
            'branches' => array_key_exists('branches', $data) ? ($data['branches'] ?? '') : $store->branches,
            'address' => array_key_exists('addr', $data) ? ($data['addr'] ?? '') : $store->address,
            'phone' => array_key_exists('phone', $data) ? ($data['phone'] ?? '') : $store->phone,
            'email' => array_key_exists('email', $data) ? ($data['email'] ?? '') : $store->email,
            'gstin' => array_key_exists('gstin', $data) ? ($data['gstin'] ?? '') : $store->gstin,
            'srv1_days' => array_key_exists('srv1Days', $data) ? (int) $data['srv1Days'] : $store->srv1_days,
            'srv2_days' => array_key_exists('srv2Days', $data) ? (int) $data['srv2Days'] : $store->srv2_days,
            'lead_days' => array_key_exists('leadDays', $data) ? (int) $data['leadDays'] : $store->lead_days,
        ]);

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "Store settings updated: {$store->store_name}",
            'time_label' => 'Just now',
            'category' => 'settings',
            'target_path' => 'settings',
            'user_id' => $request->user()?->id,
        ]);

        return response()->json($store->fresh()->toFrontendArray());
    }

    public function feed(Request $request): JsonResponse
    {
        $user = $request->user();
        $query = ActivityFeed::orderByDesc('created_at')->limit(100);
        if ($user && $user->preset !== 'admin') {
            $query->where('user_id', $user->id);
        }
        return response()->json(
            $query->get()->map->toFrontendArray()->values()
        );
    }

    public function markNotificationRead(Request $request): JsonResponse
    {
        $data = $request->validate([
            'keys' => ['required', 'array'],
            'keys.*' => ['required', 'string', 'max:120'],
        ]);

        $userId = $request->user()->id;
        foreach ($data['keys'] as $key) {
            NotificationRead::updateOrCreate(
                ['user_id' => $userId, 'notification_key' => $key],
                ['read_at' => now()]
            );
        }

        return response()->json([
            'read' => NotificationRead::where('user_id', $userId)->pluck('notification_key')->values()->all(),
        ]);
    }

    public function storeFeed(Request $request): JsonResponse
    {
        $data = $request->validate([
            't' => ['required', 'string'],
            'k' => ['nullable', 'string', 'max:40'],
            'p' => ['nullable', 'string', 'max:255'],
        ]);

        $event = ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => $data['t'],
            'time_label' => 'Just now',
            'category' => $data['k'] ?? 'system',
            'target_path' => $data['p'] ?? '',
            'user_id' => $request->user()?->id,
        ]);

        return response()->json($event->toFrontendArray(), 201);
    }
}
