<?php

namespace App\Services;

use App\Models\WhatsappMessage;
use App\Models\WhatsappSetting;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class WhatsAppService
{
    public function getSettings(): WhatsappSetting
    {
        return WhatsappSetting::firstOrCreate([], [
            'connected' => true,
            'mode' => config('services.whatsapp.mode', 'mock'),
            'endpoint' => config('services.whatsapp.endpoint', 'https://graph.facebook.com/v19.0'),
            'api_key' => config('services.whatsapp.api_key'),
            'waba_id' => config('services.whatsapp.waba_id', 'WABA-919825012345'),
            'phone_number_id' => config('services.whatsapp.phone_number_id'),
            'phone' => '+91 98250 12345',
            'display_name' => 'Mobile Point AC Care',
            'category' => 'Air Conditioner Sales & Services',
            'locality' => 'Alkapuri, Vadodara',
            'verified' => true,
            'quality_rating' => 'HIGH',
            'daily_limit' => '10,000 / day (Tier 2)',
            'status' => 'Active',
            'last_sync_at' => now(),
        ]);
    }

    public function sendTextMessage(
        string $toPhone,
        string $body,
        ?string $customerId = null,
        ?string $saleId = null,
        ?string $templateName = null
    ): WhatsappMessage {
        $settings = $this->getSettings();
        $apiKey = $settings->api_key ?: config('services.whatsapp.api_key');
        $phoneNumberId = $settings->phone_number_id ?: config('services.whatsapp.phone_number_id');
        $endpoint = rtrim($settings->endpoint ?: config('services.whatsapp.endpoint', 'https://graph.facebook.com/v19.0'), '/');

        $isLive = ($settings->mode === 'live') && !empty($apiKey) && !empty($phoneNumberId);
        $providerMsgId = null;
        $status = 'Delivered';
        $mode = 'mock';

        if ($isLive) {
            $mode = 'live';
            $normalizedPhone = preg_replace('/[^0-9]/', '', $toPhone);
            try {
                $response = Http::withToken($apiKey)
                    ->timeout(15)
                    ->post("{$endpoint}/{$phoneNumberId}/messages", [
                        'messaging_product' => 'whatsapp',
                        'recipient_type' => 'individual',
                        'to' => $normalizedPhone,
                        'type' => 'text',
                        'text' => ['preview_url' => false, 'body' => $body],
                    ]);

                if ($response->successful()) {
                    $providerMsgId = data_get($response->json(), 'messages.0.id');
                    $status = 'Sent';
                } else {
                    Log::warning('WhatsApp live send failed', [
                        'status' => $response->status(),
                        'body' => $response->body(),
                    ]);
                    $status = 'Failed';
                }
            } catch (\Throwable $e) {
                Log::error('WhatsApp live send exception', ['error' => $e->getMessage()]);
                $status = 'Failed';
            }
        } else {
            $providerMsgId = 'mock_' . Str::random(12);
            $status = 'Delivered';
        }

        $nextId = 'M' . (WhatsappMessage::count() + 701 + random_int(1, 99));
        while (WhatsappMessage::where('id', $nextId)->exists()) {
            $nextId = 'M' . random_int(1000, 99999);
        }

        return WhatsappMessage::create([
            'id' => $nextId,
            'customer_id' => $customerId,
            'sale_id' => $saleId,
            'channel' => 'WhatsApp',
            'template_name' => $templateName,
            'recipient_phone' => $toPhone,
            'sent_date' => now()->toDateString(),
            'status' => $status,
            'provider_message_id' => $providerMsgId,
            'mode' => $mode,
            'body' => $body,
        ]);
    }
}
