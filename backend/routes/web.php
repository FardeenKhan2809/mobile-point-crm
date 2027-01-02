<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BootstrapController;
use App\Http\Controllers\Api\CatalogController;
use App\Http\Controllers\Api\CustomerController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\InvoiceController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ReportController;
use App\Http\Controllers\Api\SaleController;
use App\Http\Controllers\Api\SettingsController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\WhatsAppController;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Route;

Route::prefix('api')->group(function () {

    Route::get('csrf-token', [AuthController::class, 'csrf']);
    Route::post('auth/login', [AuthController::class, 'login']);
    Route::post('auth/logout', [AuthController::class, 'logout']);

    Route::get('webhooks/whatsapp', [WhatsAppController::class, 'verifyWebhook']);
    Route::post('webhooks/whatsapp', [WhatsAppController::class, 'receiveWebhook']);

    Route::middleware('auth')->group(function () {
        Route::get('auth/me', [AuthController::class, 'me']);
        Route::get('bootstrap', [BootstrapController::class, 'index']);
        Route::get('dashboard/summary', [DashboardController::class, 'summary'])->middleware('perm:overview,view');

        Route::get('catalog/brands', [CatalogController::class, 'brands'])->middleware('perm:products,view');
        Route::get('catalog/models', [CatalogController::class, 'models'])->middleware('perm:products,view');
        Route::post('catalog/models', [CatalogController::class, 'store'])->middleware('perm:products,edit');

        Route::get('reports/model-performance', [ReportController::class, 'modelPerformance'])->middleware('perm:reports,view');

        Route::get('customers', [CustomerController::class, 'index'])->middleware('perm:customers,view');
        Route::get('customers/{id}', [CustomerController::class, 'show'])->middleware('perm:customers,view');
        Route::post('customers', [CustomerController::class, 'store'])->middleware('perm:customers,edit');
        Route::put('customers/{id}', [CustomerController::class, 'update'])->middleware('perm:customers,edit');
        Route::delete('customers/{id}', [CustomerController::class, 'destroy'])->middleware('perm:customers,delete');

        Route::get('products', [ProductController::class, 'index'])->middleware('perm:products,view');
        Route::get('products/{id}', [ProductController::class, 'show'])->middleware('perm:products,view');
        Route::post('products', [ProductController::class, 'store'])->middleware('perm:products,edit');
        Route::put('products/{id}', [ProductController::class, 'update'])->middleware('perm:products,edit');
        Route::post('products/{id}/units', [ProductController::class, 'addUnit'])->middleware('perm:products,edit');
        Route::delete('products/{id}/units/{serial}', [ProductController::class, 'deleteUnit'])->middleware('perm:products,edit');
        Route::delete('products/{id}', [ProductController::class, 'destroy'])->middleware('perm:products,delete');

        Route::get('sales', [SaleController::class, 'index'])->middleware('perm:sales,view');
        Route::get('sales/{id}', [SaleController::class, 'show'])->middleware('perm:sales,view');
        Route::post('sales', [SaleController::class, 'store'])->middleware('perm:sales,edit');
        Route::put('sales/{id}', [SaleController::class, 'update'])->middleware('perm:sales,edit');
        Route::patch('sales/{id}/service/{number}', [SaleController::class, 'updateService'])->middleware('perm:calendar,edit');
        Route::post('sales/{id}/service/{number}/feedback', [SaleController::class, 'sendFeedbackPrompt'])->middleware('perm:calendar,edit');
        Route::post('sales/{id}/service/{number}/review', [SaleController::class, 'recordFeedback'])->middleware('perm:calendar,edit');
        Route::post('sales/{id}/images', [SaleController::class, 'uploadImages'])->middleware('perm:sales,edit');
        Route::delete('sales/{id}/images/{imageId}', [SaleController::class, 'deleteImage'])->middleware('perm:sales,edit');
        Route::delete('sales/{id}', [SaleController::class, 'destroy'])->middleware('perm:sales,delete');

        Route::get('invoices', [InvoiceController::class, 'index'])->middleware('perm:invoices,view');
        Route::get('invoices/{id}', [InvoiceController::class, 'show'])->middleware('perm:invoices,view');
        Route::put('invoices/{id}', [InvoiceController::class, 'update'])->middleware('perm:invoices,edit');

        Route::prefix('whatsapp')->group(function () {
            Route::get('settings', [WhatsAppController::class, 'settings'])->middleware('perm:automations,view');
            Route::put('settings', [WhatsAppController::class, 'updateSettings'])->middleware('perm:automations,edit');

            Route::get('automations', [WhatsAppController::class, 'automations'])->middleware('perm:automations,view');
            Route::put('automations/{id}', [WhatsAppController::class, 'updateAutomation'])->middleware('perm:automations,edit');
            Route::delete('automations/{id}', [WhatsAppController::class, 'deleteAutomation'])->middleware('perm:automations,delete');

            Route::get('templates', [WhatsAppController::class, 'templates'])->middleware('perm:automations,view');
            Route::post('templates/sync', [WhatsAppController::class, 'syncTemplates'])->middleware('perm:automations,view');
            Route::post('templates', [WhatsAppController::class, 'storeTemplate'])->middleware('perm:automations,edit');
            Route::put('templates/{id}', [WhatsAppController::class, 'updateTemplate'])->middleware('perm:automations,edit');
            Route::delete('templates/{id}', [WhatsAppController::class, 'deleteTemplate'])->middleware('perm:automations,delete');

            Route::get('campaigns', [WhatsAppController::class, 'campaigns'])->middleware('perm:automations,view');
            Route::post('campaigns', [WhatsAppController::class, 'storeCampaign'])->middleware('perm:automations,edit');

            Route::get('messages', [WhatsAppController::class, 'messages'])->middleware('perm:automations,view');
            Route::post('messages', [WhatsAppController::class, 'sendMessage'])->middleware('perm:automations,edit');
        });

        Route::get('users', [UserController::class, 'index'])->middleware('perm:users,view');
        Route::post('users', [UserController::class, 'store'])->middleware('perm:users,edit');
        Route::put('users/{id}', [UserController::class, 'update'])->middleware('perm:users,edit');
        Route::delete('users/{id}', [UserController::class, 'destroy'])->middleware('perm:users,delete');

        Route::get('settings', [SettingsController::class, 'show']);
        Route::put('settings', [SettingsController::class, 'update'])->middleware('perm:settings,edit');
        Route::get('feed', [SettingsController::class, 'feed']);
        Route::post('feed', [SettingsController::class, 'storeFeed']);
        Route::post('notifications/read', [SettingsController::class, 'markNotificationRead']);
    });
});

$frontendRoot = realpath(base_path('../frontend'));

Route::get('/', function () use ($frontendRoot) {
    $index = $frontendRoot . DIRECTORY_SEPARATOR . 'index.html';
    abort_unless(File::exists($index), 404);
    return response(File::get($index), 200, ['Content-Type' => 'text/html; charset=UTF-8']);
});

Route::get('/{folder}/{path}', function (string $folder, string $path) use ($frontendRoot) {
    $allowed = ['css', 'js', 'assets', 'data'];
    abort_unless(in_array($folder, $allowed, true), 404);

    $fullPath = realpath($frontendRoot . DIRECTORY_SEPARATOR . $folder . DIRECTORY_SEPARATOR . $path);
    $baseDir = realpath($frontendRoot . DIRECTORY_SEPARATOR . $folder);
    abort_unless($fullPath && $baseDir && str_starts_with($fullPath, $baseDir) && File::isFile($fullPath), 404);

    $ext = strtolower(pathinfo($fullPath, PATHINFO_EXTENSION));
    $mime = match ($ext) {
        'js' => 'application/javascript; charset=UTF-8',
        'css' => 'text/css; charset=UTF-8',
        'json' => 'application/json; charset=UTF-8',
        'svg' => 'image/svg+xml',
        'png' => 'image/png',
        'jpg', 'jpeg' => 'image/jpeg',
        'webp' => 'image/webp',
        default => File::mimeType($fullPath) ?: 'application/octet-stream',
    };

    return response()->file($fullPath, ['Content-Type' => $mime]);
})->where('path', '.*');
