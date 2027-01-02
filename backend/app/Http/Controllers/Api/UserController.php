<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityFeed;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(User::orderByDesc('created_at')->orderByDesc('id')->get()->map->toFrontendArray()->values());
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'unique:users,email'],
            'phone' => ['nullable', 'string', 'max:40'],
            'password' => ['nullable', 'string', 'min:6'],
            'status' => ['nullable', 'in:Active,Inactive'],
            'preset' => ['nullable', 'in:admin,manager,cashier,support'],
            'permissions' => ['nullable', 'array'],
        ]);

        $presets = DatabaseSeeder::presets();
        $preset = $data['preset'] ?? 'support';
        $code = 'U' . (User::withTrashed()->count() + 1);
        while (User::withTrashed()->where('code', $code)->exists()) {
            $code = 'U' . random_int(10, 9999);
        }

        $user = User::create([
            'code' => $code,
            'name' => $data['name'],
            'email' => $data['email'],
            'phone' => $data['phone'] ?? '',
            'password' => Hash::make($data['password'] ?: 'password123'),
            'status' => $data['status'] ?? 'Active',
            'preset' => $preset,
            'permissions' => $data['permissions'] ?? $presets[$preset],
        ]);

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "User created: {$user->name}",
            'time_label' => 'Just now',
            'category' => 'users',
            'target_path' => "users/{$user->code}",
            'user_id' => $request->user()?->id,
        ]);

        return response()->json($user->toFrontendArray(), 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $user = $this->findByCodeOrId($id);
        $data = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'email' => ['sometimes', 'required', 'email', 'unique:users,email,' . $user->id],
            'phone' => ['nullable', 'string', 'max:40'],
            'password' => ['nullable', 'string', 'min:6'],
            'status' => ['nullable', 'in:Active,Inactive'],
            'preset' => ['nullable', 'in:admin,manager,cashier,support'],
            'permissions' => ['nullable', 'array'],
        ]);

        $updates = [
            'name' => $data['name'] ?? $user->name,
            'email' => $data['email'] ?? $user->email,
            'phone' => array_key_exists('phone', $data) ? ($data['phone'] ?? '') : $user->phone,
            'status' => $data['status'] ?? $user->status,
            'preset' => $data['preset'] ?? $user->preset,
            'permissions' => $data['permissions'] ?? $user->permissions,
        ];
        if (!empty($data['password'])) {
            $updates['password'] = Hash::make($data['password']);
        }

        $user->update($updates);

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "User updated: {$user->name}",
            'time_label' => 'Just now',
            'category' => 'users',
            'target_path' => 'users/' . ($user->code ?: ('U' . $user->id)),
            'user_id' => $request->user()?->id,
        ]);

        return response()->json($user->fresh()->toFrontendArray());
    }

    public function destroy(Request $request, string $id): JsonResponse
    {
        $user = $this->findByCodeOrId($id);
        if ($user->id === $request->user()?->id) {
            return response()->json(['message' => 'You cannot delete your own active account.'], 422);
        }
        $name = $user->name;
        $user->delete();

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "User deleted: {$name}",
            'time_label' => 'Just now',
            'category' => 'users',
            'target_path' => 'users',
            'user_id' => $request->user()?->id,
        ]);

        return response()->json(['deleted' => true, 'id' => $id]);
    }

    private function findByCodeOrId(string $id): User
    {
        $query = User::where('code', $id);
        if (ctype_digit($id)) {
            $query->orWhere('id', (int) $id);
        }
        return $query->firstOrFail();
    }
}
