<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityFeed;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    public function csrf(Request $request): JsonResponse
    {
        return response()->json([
            'csrfToken' => csrf_token(),
        ]);
    }

    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $user = User::where('email', $credentials['email'])->first();
        if (!$user || $user->status !== 'Active') {
            return response()->json(['message' => 'Invalid credentials or inactive account.'], 401);
        }

        if (!Auth::attempt($credentials, (bool) $request->boolean('remember', true))) {
            return response()->json(['message' => 'Invalid email or password.'], 401);
        }

        $request->session()->regenerate();

        $user = Auth::user();
        $user->forceFill(['last_login_at' => now()])->save();

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "User signed in: {$user->name}",
            'time_label' => 'Just now',
            'category' => 'users',
            'target_path' => 'users/' . ($user->code ?: ('U' . $user->id)),
            'user_id' => $user->id,
        ]);

        return response()->json([
            'user' => $user->toFrontendArray(),
            'csrfToken' => csrf_token(),
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }
        return response()->json([
            'user' => $user->toFrontendArray(),
            'csrfToken' => csrf_token(),
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'message' => 'Logged out successfully.',
            'csrfToken' => csrf_token(),
        ]);
    }
}
