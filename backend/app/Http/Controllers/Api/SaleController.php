<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AcCatalogModel;
use App\Models\ActivityFeed;
use App\Models\Automation;
use App\Models\Invoice;
use App\Models\Sale;
use App\Models\SaleImage;
use App\Models\ServiceReview;
use App\Models\StoreSetting;
use App\Services\WhatsAppService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class SaleController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Sale::with(['images', 'reviews'])->orderByDesc('sale_date')->orderByDesc('created_at');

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
        return response()->json(Sale::with(['images', 'reviews'])->findOrFail($id)->toFrontendArray());
    }

    public function store(Request $request, WhatsAppService $wa): JsonResponse
    {
        $data = $request->validate([
            'id' => ['nullable', 'string', 'max:40'],
            'invId' => ['nullable', 'string', 'max:40'],
            'cid' => ['nullable', 'string', 'max:32'],
            'custName' => ['required', 'string', 'max:255'],
            'custPhone' => ['nullable', 'string', 'max:40'],
            'custAltPhone' => ['nullable', 'string', 'max:40'],
            'custAddress' => ['nullable', 'string'],
            'custLandmark' => ['nullable', 'string', 'max:255'],
            'custLocality' => ['nullable', 'string', 'max:120'],
            'custPincode' => ['nullable', 'string', 'max:20'],
            'pid' => ['nullable', 'string', 'max:32'],
            'catalogModelId' => ['nullable', 'integer'],
            'brand' => ['required', 'string', 'max:80'],
            'model' => ['required', 'string', 'max:120'],
            'capacity' => ['nullable', 'string', 'max:40'],
            'star' => ['nullable', 'string', 'max:30'],
            'invType' => ['nullable', 'string', 'max:40'],
            'sn' => ['required', 'string', 'max:120'],
            'quantity' => ['nullable', 'integer', 'min:1', 'max:500'],
            'date' => ['required', 'date'],
            'shopName' => ['nullable', 'string', 'max:255'],
            'installDate' => ['nullable', 'date'],
            'srv1Date' => ['nullable', 'date'],
            'srv2Date' => ['nullable', 'date'],
            'pay' => ['nullable', 'string', 'max:40'],
            'technician' => ['nullable', 'string', 'max:255'],
            'notes' => ['nullable', 'string'],
        ]);

        $store = StoreSetting::first();
        $saleDate = Carbon::parse($data['date']);
        $srv1Date = !empty($data['srv1Date']) ? $data['srv1Date'] : $saleDate->copy()->addDays($store?->srv1_days ?? 120)->toDateString();
        $srv2Date = !empty($data['srv2Date']) ? $data['srv2Date'] : $saleDate->copy()->addDays($store?->srv2_days ?? 330)->toDateString();

        $sale = DB::transaction(function () use ($data, $srv1Date, $srv2Date, $store) {
            $catalogModel = !empty($data['catalogModelId'])
                ? AcCatalogModel::find($data['catalogModelId'])
                : AcCatalogModel::where('brand', trim($data['brand']))->where('model', trim($data['model']))->first();

            if (!$catalogModel) {
                $catalogModel = AcCatalogModel::create([
                    'brand' => trim($data['brand']),
                    'model' => trim($data['model']),
                    'source' => 'custom',
                    'capacity' => $data['capacity'] ?? null,
                    'star' => $data['star'] ?? null,
                    'inv_type' => $data['invType'] ?? null,
                ]);
                Cache::forget('ac_catalog_brands');
            }

            $saleId = $data['id'] ?? $this->nextSaleId();
            $invId = $data['invId'] ?? $this->nextInvoiceId();

            $sale = Sale::create([
                'id' => $saleId,
                'invoice_id' => $invId,
                'customer_id' => !empty($data['cid']) ? $data['cid'] : null,
                'cust_name' => $data['custName'],
                'cust_phone' => $data['custPhone'] ?? '',
                'cust_alt_phone' => $data['custAltPhone'] ?? '',
                'cust_address' => $data['custAddress'] ?? '',
                'cust_landmark' => $data['custLandmark'] ?? '',
                'cust_locality' => $data['custLocality'] ?? '',
                'cust_pincode' => $data['custPincode'] ?? '',
                'product_id' => !empty($data['pid']) ? $data['pid'] : null,
                'catalog_model_id' => $catalogModel->id,
                'brand' => $catalogModel->brand,
                'model' => $catalogModel->model,
                'serial_number' => $data['sn'],
                'quantity' => (int) ($data['quantity'] ?? 1),
                'sale_date' => $data['date'],
                'shop_name' => $data['shopName'] ?? ($store?->store_name ?? 'Mobile Point AC Care'),
                'install_date' => !empty($data['installDate']) ? $data['installDate'] : null,
                'srv1_date' => $srv1Date,
                'srv1_status' => 'Reminder Scheduled',
                'srv2_date' => $srv2Date,
                'srv2_status' => 'Reminder Scheduled',
                'technician' => $data['technician'] ?? 'Brand Authorized Technician',
                'notes' => $data['notes'] ?? '',
            ]);

            Invoice::updateOrCreate(
                ['id' => $invId],
                [
                    'sale_id' => $sale->id,
                    'customer_id' => $sale->customer_id,
                    'invoice_date' => $sale->sale_date,
                    'shop_name' => $sale->shop_name,
                    'brand' => $sale->brand,
                    'model' => $sale->model,
                    'serial_number' => $sale->serial_number,
                    'payment_method' => $data['pay'] ?? 'UPI',
                    'srv1_date' => $srv1Date,
                    'srv2_date' => $srv2Date,
                ]
            );

            return $sale;
        });

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "Sale recorded: {$sale->quantity}x {$sale->brand} {$sale->model} for {$sale->cust_name}",
            'time_label' => 'Just now',
            'category' => 'sales',
            'target_path' => "sales/{$sale->id}",
            'user_id' => $request->user()?->id,
        ]);

        $greeting = Automation::where('id', 'W2')->where('enabled', true)->first();
        if ($greeting && $sale->cust_phone) {
            $body = str_replace(
                ['{{name}}', '{{brand}}', '{{model}}', '{{sn}}', '{{shop}}', '{{installDate}}', '{{phone}}'],
                [$sale->cust_name, $sale->brand, $sale->model, $sale->serial_number, $sale->shop_name, optional($sale->install_date)->format('Y-m-d') ?? '', $store?->phone ?? ''],
                $greeting->body
            );
            $wa->sendTextMessage($sale->cust_phone, $body, $sale->customer_id, $sale->id, $greeting->name);
            $greeting->increment('sent_count');
        }

        $sale->load(['images', 'reviews']);
        $invoice = Invoice::where('sale_id', $sale->id)->first();

        return response()->json([
            'sale' => $sale->toFrontendArray(),
            'invoice' => $invoice?->toFrontendArray(),
        ], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $sale = Sale::findOrFail($id);
        $data = $request->validate([
            'quantity' => ['nullable', 'integer', 'min:1', 'max:500'],
            'installDate' => ['nullable', 'date'],
            'srv1Date' => ['nullable', 'date'],
            'srv1Status' => ['nullable', 'string', 'max:30'],
            'srv1DoneDate' => ['nullable', 'date'],
            'srv2Date' => ['nullable', 'date'],
            'srv2Status' => ['nullable', 'string', 'max:30'],
            'srv2DoneDate' => ['nullable', 'date'],
            'technician' => ['nullable', 'string', 'max:255'],
            'notes' => ['nullable', 'string'],
        ]);

        $sale->update([
            'quantity' => array_key_exists('quantity', $data) && $data['quantity'] !== null ? (int) $data['quantity'] : $sale->quantity,
            'install_date' => array_key_exists('installDate', $data) ? (!empty($data['installDate']) ? $data['installDate'] : null) : $sale->install_date,
            'srv1_date' => array_key_exists('srv1Date', $data) ? (!empty($data['srv1Date']) ? $data['srv1Date'] : null) : $sale->srv1_date,
            'srv1_status' => $data['srv1Status'] ?? $sale->srv1_status,
            'srv1_done_date' => array_key_exists('srv1DoneDate', $data) ? (!empty($data['srv1DoneDate']) ? $data['srv1DoneDate'] : null) : $sale->srv1_done_date,
            'srv2_date' => array_key_exists('srv2Date', $data) ? (!empty($data['srv2Date']) ? $data['srv2Date'] : null) : $sale->srv2_date,
            'srv2_status' => $data['srv2Status'] ?? $sale->srv2_status,
            'srv2_done_date' => array_key_exists('srv2DoneDate', $data) ? (!empty($data['srv2DoneDate']) ? $data['srv2DoneDate'] : null) : $sale->srv2_done_date,
            'technician' => array_key_exists('technician', $data) ? ($data['technician'] ?? '') : $sale->technician,
            'notes' => array_key_exists('notes', $data) ? ($data['notes'] ?? '') : $sale->notes,
        ]);

        return response()->json($sale->load(['images', 'reviews'])->toFrontendArray());
    }

    public function updateService(Request $request, string $id, int $number): JsonResponse
    {
        abort_unless(in_array($number, [1, 2], true), 400, 'Service number must be 1 or 2.');
        $sale = Sale::findOrFail($id);
        $data = $request->validate([
            'status' => ['required', 'string', 'max:30'],
            'doneDate' => ['nullable', 'date'],
            'dueDate' => ['nullable', 'date'],
            'technician' => ['nullable', 'string', 'max:255'],
        ]);

        $prefix = $number === 1 ? 'srv1' : 'srv2';
        $updates = ["{$prefix}_status" => $data['status']];
        if (array_key_exists('doneDate', $data)) {
            $updates["{$prefix}_done_date"] = !empty($data['doneDate']) ? $data['doneDate'] : null;
        }
        if (array_key_exists('dueDate', $data)) {
            $updates["{$prefix}_date"] = !empty($data['dueDate']) ? $data['dueDate'] : null;
        }
        if (array_key_exists('technician', $data)) {
            $updates['technician'] = $data['technician'] ?? '';
        }

        $sale->update($updates);

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "Service #{$number} updated to {$data['status']} for {$sale->cust_name} ({$sale->brand} {$sale->model})",
            'time_label' => 'Just now',
            'category' => 'calendar',
            'target_path' => "sales/{$sale->id}",
            'user_id' => $request->user()?->id,
        ]);

        return response()->json($sale->load(['images', 'reviews'])->toFrontendArray());
    }

    public function sendFeedbackPrompt(Request $request, string $id, int $number, WhatsAppService $wa): JsonResponse
    {
        abort_unless(in_array($number, [1, 2], true), 400, 'Service number must be 1 or 2.');
        $sale = Sale::findOrFail($id);
        if (!$sale->cust_phone) {
            return response()->json(['message' => 'Customer phone number is missing.'], 422);
        }

        $store = StoreSetting::first();
        $storeName = $store?->store_name ?? 'Mobile Point AC Care';
        $ordinal = $number === 1 ? '1st' : '2nd';

        $body = "Hi {$sale->cust_name}, checking in from {$storeName}! Has your {$ordinal} complimentary service for your {$sale->brand} {$sale->model} (S/N: {$sale->serial_number}) been completed?\n\nPlease reply YES or NO, and rate your AC experience from 1 to 5 (e.g. \"YES 5\"). Thank you!";

        $msg = $wa->sendTextMessage($sale->cust_phone, $body, $sale->customer_id, $sale->id, "Service #{$number} Feedback Check-in");
        $sale->update(["srv{$number}_feedback_sent_at" => now()]);

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "Feedback check-in sent for Service #{$number} to {$sale->cust_name}",
            'time_label' => 'Just now',
            'category' => 'messages',
            'target_path' => "sales/{$sale->id}",
            'user_id' => $request->user()?->id,
        ]);

        return response()->json([
            'message' => $msg->toFrontendArray(),
            'sale' => $sale->fresh(['images', 'reviews'])->toFrontendArray(),
        ]);
    }

    public function recordFeedback(Request $request, string $id, int $number): JsonResponse
    {
        abort_unless(in_array($number, [1, 2], true), 400, 'Service number must be 1 or 2.');
        $sale = Sale::findOrFail($id);
        $data = $request->validate([
            'serviceDone' => ['nullable', 'boolean'],
            'rating' => ['nullable', 'integer', 'min:1', 'max:5'],
            'comment' => ['nullable', 'string', 'max:1000'],
            'channel' => ['nullable', 'string', 'max:30'],
        ]);

        $review = ServiceReview::updateOrCreate(
            ['sale_id' => $sale->id, 'service_number' => $number],
            [
                'customer_id' => $sale->customer_id,
                'service_done' => array_key_exists('serviceDone', $data) ? $data['serviceDone'] : null,
                'rating' => $data['rating'] ?? null,
                'comment' => $data['comment'] ?? null,
                'channel' => $data['channel'] ?? 'WhatsApp',
                'replied_at' => now(),
            ]
        );

        $prefix = $number === 1 ? 'srv1' : 'srv2';
        $updates = [];
        if (array_key_exists('serviceDone', $data) && $data['serviceDone'] !== null) {
            $updates["{$prefix}_confirmed"] = (bool) $data['serviceDone'];
            $updates["{$prefix}_status"] = $data['serviceDone'] ? 'Completed' : 'Pending Confirmation';
            if ($data['serviceDone']) {
                $updates["{$prefix}_done_date"] = now()->toDateString();
            }
        }
        if (!empty($updates)) {
            $sale->update($updates);
        }

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "Customer feedback recorded for {$sale->cust_name} (Service #{$number}" . ($review->rating ? ", {$review->rating}/5★" : '') . ')',
            'time_label' => 'Just now',
            'category' => 'calendar',
            'target_path' => "sales/{$sale->id}",
            'user_id' => $request->user()?->id,
        ]);

        return response()->json([
            'review' => $review->toFrontendArray(),
            'sale' => $sale->fresh(['images', 'reviews'])->toFrontendArray(),
        ]);
    }

    public function uploadImages(Request $request, string $id): JsonResponse
    {
        $sale = Sale::findOrFail($id);
        $request->validate([
            'images' => ['required', 'array', 'max:10'],
            'images.*' => ['required', 'image', 'max:5120'],
        ]);

        foreach ($request->file('images') as $file) {
            $path = $file->store("sales/{$sale->id}", 'public');
            SaleImage::create([
                'sale_id' => $sale->id,
                'path' => $path,
                'original_name' => $file->getClientOriginalName(),
                'mime_type' => $file->getClientMimeType(),
                'size' => $file->getSize(),
            ]);
        }

        return response()->json($sale->load(['images', 'reviews'])->toFrontendArray(), 201);
    }

    public function deleteImage(string $id, int $imageId): JsonResponse
    {
        $image = SaleImage::where('sale_id', $id)->findOrFail($imageId);
        Storage::disk('public')->delete($image->path);
        $image->delete();

        return response()->json(Sale::with(['images', 'reviews'])->findOrFail($id)->toFrontendArray());
    }

    public function destroy(string $id): JsonResponse
    {
        $sale = Sale::with('images')->findOrFail($id);
        foreach ($sale->images as $img) {
            Storage::disk('public')->delete($img->path);
        }
        $sale->delete();

        return response()->json(['deleted' => true, 'id' => $id]);
    }

    private function nextSaleId(): string
    {
        $year = now()->year;
        $num = Sale::count() + 1;
        do {
            $id = sprintf('SALE-%d-%03d', $year, $num++);
        } while (Sale::where('id', $id)->exists());
        return $id;
    }

    private function nextInvoiceId(): string
    {
        $num = Invoice::count() + 5001;
        while (Invoice::where('id', "INV-{$num}")->exists()) {
            $num++;
        }
        return "INV-{$num}";
    }
}
