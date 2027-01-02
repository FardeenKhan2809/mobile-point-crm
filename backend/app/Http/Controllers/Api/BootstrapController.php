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

        $feedQuery = ActivityFeed::orderByDesc('created_at')->limit(50);
        if ($user->preset !== 'admin') {
            $feedQuery->where('user_id', $user->id);
        }

        $state = [
            'set' => $store->toFrontendArray(),
            'read' => $readKeys,
            'feed' => $feedQuery->get()->map->toFrontendArray()->values()->all(),
        ];

        // Legacy opt-in (?full=1): still strictly permission-gated and bounded
        if ($request->boolean('full')) {
            if ($user->hasPermission('customers', 'view')) {
                $state['customers'] = Customer::orderByDesc('created_at')->limit(500)->get()->map->toFrontendArray()->values()->all();
            }
            if ($user->hasPermission('products', 'view')) {
                $state['products'] = Product::orderByDesc('created_at')->orderByDesc('id')->limit(500)->get()->map->toFrontendArray()->values()->all();
            }
            if ($user->hasPermission('sales', 'view')) {
                $state['sales'] = Sale::with(['images', 'reviews'])->orderByDesc('sale_date')->orderByDesc('created_at')->limit(500)->get()->map->toFrontendArray()->values()->all();
            }
            if ($user->hasPermission('invoices', 'view')) {
                $state['invoices'] = Invoice::orderByDesc('invoice_date')->orderByDesc('created_at')->limit(500)->get()->map->toFrontendArray()->values()->all();
            }
            if ($user->hasPermission('automations', 'view')) {
                $state['automations'] = Automation::orderBy('id')->get()->map->toFrontendArray()->values()->all();
                $state['templates'] = WhatsappTemplate::orderBy('name')->get()->map->toFrontendArray()->values()->all();
                $state['campaigns'] = WhatsappCampaign::orderByDesc('created_at')->limit(200)->get()->map->toFrontendArray()->values()->all();
                $state['msgs'] = WhatsappMessage::orderByDesc('created_at')->limit(200)->get()->map->toFrontendArray()->values()->all();
                $state['whatsapp'] = $wa->getSettings()->toFrontendArray();
            }
            if ($user->hasPermission('users', 'view')) {
                $state['users'] = User::orderByDesc('created_at')->orderByDesc('id')->get()->map->toFrontendArray()->values()->all();
            }
        }

        return response()->json([
            'user' => $user->toFrontendArray(),
            'csrfToken' => csrf_token(),
            'state' => $state,
        ]);
    }
}
