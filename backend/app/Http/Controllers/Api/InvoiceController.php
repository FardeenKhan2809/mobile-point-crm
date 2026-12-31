<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InvoiceController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(
            Invoice::orderByDesc('invoice_date')->orderByDesc('created_at')->get()->map->toFrontendArray()->values()
        );
    }

    public function show(string $id): JsonResponse
    {
        return response()->json(Invoice::findOrFail($id)->toFrontendArray());
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $invoice = Invoice::findOrFail($id);
        $data = $request->validate([
            'pay' => ['nullable', 'string', 'max:40'],
            'shopName' => ['nullable', 'string', 'max:255'],
        ]);

        $invoice->update([
            'payment_method' => $data['pay'] ?? $invoice->payment_method,
            'shop_name' => $data['shopName'] ?? $invoice->shop_name,
        ]);

        return response()->json($invoice->toFrontendArray());
    }
}
