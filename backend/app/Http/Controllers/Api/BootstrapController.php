<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityFeed;
use App\Models\Automation;
use App\Models\Customer;
use App\Models\Invoice;
use App\Models\NotificationRead;
use App\Models\Product;
use App\Models\Sale;
use App\Models\StoreSetting;
use App\Models\User;
use App\Models\WhatsappCampaign;
use App\Models\WhatsappMessage;
use App\Models\WhatsappTemplate;
use App\Services\WhatsAppService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BootstrapController extends Controller
{
    public function index(Request $request, WhatsAppService $wa): JsonResponse
    {
        $user = $request->user();
        $store = StoreSetting::firstOrCreate(['id' => 1], [
            'theme' => 'light',
            'store_name' => 'Mobile Point AC Care',
            'srv1_days' => 120,
            'srv2_days' => 330,
            'lead_days' => 14,
        ]);

        $readKeys = NotificationRead::where('user_id', $user->id)
            ->pluck('notification_key')
            ->values()
            ->all();

        $state = [
            'customers' => Customer::orderByDesc('created_at')->get()->map->toFrontendArray()->values()->all(),
            'products' => Product::orderBy('brand')->get()->map->toFrontendArray()->values()->all(),
            'sales' => Sale::with(['images', 'reviews'])->orderByDesc('sale_date')->orderByDesc('created_at')->get()->map->toFrontendArray()->values()->all(),
            'invoices' => Invoice::orderByDesc('invoice_date')->orderByDesc('created_at')->get()->map->toFrontendArray()->values()->all(),
            'automations' => Automation::orderBy('id')->get()->map->toFrontendArray()->values()->all(),
            'templates' => WhatsappTemplate::orderBy('name')->get()->map->toFrontendArray()->values()->all(),
            'campaigns' => WhatsappCampaign::orderByDesc('created_at')->get()->map->toFrontendArray()->values()->all(),
            'msgs' => WhatsappMessage::orderByDesc('created_at')->get()->map->toFrontendArray()->values()->all(),
            'feed' => ActivityFeed::orderByDesc('created_at')->limit(100)->get()->map->toFrontendArray()->values()->all(),
            'read' => $readKeys,
            'users' => User::orderBy('id')->get()->map->toFrontendArray()->values()->all(),
            'set' => $store->toFrontendArray(),
            'whatsapp' => $wa->getSettings()->toFrontendArray(),
        ];

        return response()->json([
            'user' => $user->toFrontendArray(),
            'csrfToken' => csrf_token(),
            'state' => $state,
        ]);
    }
}
