<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsurePermission
{
    public function handle(Request $request, Closure $next, string $module, string $ability = 'view'): Response
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }
        if ($user->status !== 'Active') {
            return response()->json(['message' => 'Your account is inactive.'], 403);
        }
        if (!$user->hasPermission($module, $ability)) {
            return response()->json([
                'message' => "Forbidden: missing {$module}.{$ability} permission.",
            ], 403);
        }

        return $next($request);
    }
}
