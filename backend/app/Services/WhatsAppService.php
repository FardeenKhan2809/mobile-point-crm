<?php

namespace App\Services;

use App\Models\StoreSetting;
use App\Models\WhatsappMessage;
use App\Models\WhatsappSetting;
use App\Models\WhatsappTemplate;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class WhatsAppService
{
    private ?string $lastError = null;

    public function lastError(): ?string
    {
        return $this->lastError;
    }

    private function normalizePhone(string $phone): string
    {
        $digits = preg_replace('/[^0-9]/', '', $phone);
        if (strlen($digits) === 10) {
            return '91' . $digits;
        }
        return $digits;
    }

    private function nextMessageId(): string
    {
        $nextId = 'M' . (WhatsappMessage::count() + 701 + random_int(1, 99));
        while (WhatsappMessage::where('id', $nextId)->exists()) {
            $nextId = 'M' . random_int(1000, 99999);
        }
        return $nextId;
    }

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
        $c = $this->credentials();
        $isLive = $c['isLive'] && !empty($c['apiKey']) && !empty($c['phoneNumberId']);
        $providerMsgId = null;
        $status = 'Delivered';
        $mode = 'mock';

        if ($isLive) {
            $this->lastError = null;
            $mode = 'live';
            $normalizedPhone = $this->normalizePhone($toPhone);
            try {
                $response = Http::withToken($c['apiKey'])
                    ->timeout(15)
                    ->post("{$c['endpoint']}/{$c['phoneNumberId']}/messages", [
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
                    $this->lastError = data_get($response->json(), 'error.error_user_msg')
                        ?: data_get($response->json(), 'error.message', 'Meta rejected the message.');
                    Log::warning('WhatsApp live send failed', [
                        'status' => $response->status(),
                        'body' => $response->body(),
                    ]);
                    $status = 'Failed';
                }
            } catch (\Throwable $e) {
                $this->lastError = $e->getMessage();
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

    public function isLiveConfigured(): bool
    {
        $c = $this->credentials();
        return $c['isLive'] && !empty($c['apiKey']) && !empty($c['wabaId']);
    }

    private function credentials(): array
    {
        return [
            'apiKey' => config('services.whatsapp.api_key'),
            'wabaId' => config('services.whatsapp.waba_id'),
            'phoneNumberId' => config('services.whatsapp.phone_number_id'),
            'endpoint' => rtrim(config('services.whatsapp.endpoint', 'https://graph.facebook.com/v21.0'), '/'),
            'isLive' => strtolower((string) config('services.whatsapp.mode', 'mock')) === 'live',
        ];
    }

    public static function sampleValuesMap(): array
    {
        return [
            'customer.name' => 'Amit Sharma',
            'customer.phone' => '+91 98250 12345',
            'sale.brand' => 'Daikin',
            'sale.model' => 'FTKF35TV16U',
            'sale.sn' => 'DK-71001',
            'sale.date' => '2 Jan 2027',
            'sale.installDate' => '3 Jan 2027',
            'sale.srv1Date' => '10 Jan 2027',
            'sale.srv2Date' => '28 Nov 2027',
            'store.name' => 'Mobile Point AC Care',
            'store.phone' => '+91 98250 00000',
            'store.branch' => 'Alkapuri',
        ];
    }

    public function resolveVariables(array $variableMap, ?object $customer = null, ?object $sale = null, ?object $store = null): array
    {
        $samples = self::sampleValuesMap();
        $out = [];
        foreach (array_values($variableMap) as $key) {
            $k = (string) $key;
            $val = match ($k) {
                'customer.name' => $customer?->name ?? $sale?->cust_name ?? $samples[$k],
                'customer.phone' => $customer?->phone ?? $sale?->cust_phone ?? $samples[$k],
                'sale.brand' => $sale?->brand ?? $samples[$k],
                'sale.model' => $sale?->model ?? $samples[$k],
                'sale.sn' => $sale?->serial_number ?? $samples[$k],
                'sale.date' => $sale?->sale_date ? $sale->sale_date->format('j M Y') : $samples[$k],
                'sale.installDate' => $sale?->install_date ? $sale->install_date->format('j M Y') : $samples[$k],
                'sale.srv1Date' => $sale?->srv1_date ? $sale->srv1_date->format('j M Y') : $samples[$k],
                'sale.srv2Date' => $sale?->srv2_date ? $sale->srv2_date->format('j M Y') : $samples[$k],
                'store.name' => $store?->store_name ?? $samples[$k],
                'store.phone' => $store?->phone ?? $samples[$k],
                'store.branch' => $sale?->shop_name ?? $store?->store_name ?? $samples[$k],
                default => $samples[$k] ?? 'Value',
            };
            $out[] = (string) ($val !== '' ? $val : ($samples[$k] ?? 'Value'));
        }
        return $out;
    }

    private function buildComponents(array $data): array
    {
        $components = [];
        if (!empty($data['header'])) {
            $components[] = [
                'type' => 'HEADER',
                'format' => 'TEXT',
                'text' => $data['header'],
            ];
        }
        $bodyComp = [
            'type' => 'BODY',
            'text' => $data['body'],
        ];
        if (preg_match_all('/\{\{(\d+)\}\}/', (string) ($data['body'] ?? ''), $matches)) {
            $maxIdx = max(array_map('intval', $matches[1]));
            $samplesMap = self::sampleValuesMap();
            $varMap = is_array($data['variableMap'] ?? null) ? array_values($data['variableMap']) : [];
            $examples = [];
            for ($i = 0; $i < $maxIdx; $i++) {
                $key = $varMap[$i] ?? '';
                $examples[] = $samplesMap[$key] ?? ('Sample ' . ($i + 1));
            }
            if (!empty($examples)) {
                $bodyComp['example'] = ['body_text' => [$examples]];
            }
        }
        $components[] = $bodyComp;
        if (!empty($data['footer'])) {
            $components[] = [
                'type' => 'FOOTER',
                'text' => $data['footer'],
            ];
        }
        if (!empty($data['buttons']) && is_array($data['buttons'])) {
            $btns = [];
            foreach ($data['buttons'] as $b) {
                $text = is_array($b) ? ($b['text'] ?? '') : (string) $b;
                $type = is_array($b) ? strtoupper($b['type'] ?? 'QUICK_REPLY') : 'QUICK_REPLY';
                if ($text === '') {
                    continue;
                }
                if ($type === 'URL' && !empty($b['url'])) {
                    $btns[] = ['type' => 'URL', 'text' => $text, 'url' => $b['url']];
                } elseif ($type === 'PHONE_NUMBER' && !empty($b['phone_number'])) {
                    $btns[] = ['type' => 'PHONE_NUMBER', 'text' => $text, 'phone_number' => preg_replace('/\s+/', '', (string) $b['phone_number'])];
                } else {
                    $btns[] = ['type' => 'QUICK_REPLY', 'text' => $text];
                }
            }
            if (!empty($btns)) {
                $components[] = ['type' => 'BUTTONS', 'buttons' => $btns];
            }
        }
        return $components;
    }

    public function fetchMetaPhoneProfile(): array
    {
        $c = $this->credentials();
        if (!$c['isLive'] || empty($c['apiKey']) || empty($c['phoneNumberId'])) {
            return ['ok' => false];
        }
        $response = Http::withToken($c['apiKey'])
            ->timeout(15)
            ->get("{$c['endpoint']}/{$c['phoneNumberId']}", [
                'fields' => 'display_phone_number,verified_name,quality_rating',
            ]);
        if (!$response->successful()) {
            return ['ok' => false];
        }
        $data = $response->json();
        $settings = $this->getSettings();
        $updates = ['last_sync_at' => now(), 'mode' => 'live', 'waba_id' => $c['wabaId'], 'phone_number_id' => $c['phoneNumberId']];
        if (!empty($data['display_phone_number'])) {
            $updates['phone'] = $data['display_phone_number'];
        }
        if (!empty($data['verified_name'])) {
            $updates['display_name'] = $data['verified_name'];
        }
        if (!empty($data['quality_rating'])) {
            $updates['quality_rating'] = strtoupper((string) $data['quality_rating']);
        }
        $settings->update($updates);
        return ['ok' => true, 'settings' => $settings->fresh()->toFrontendArray()];
    }

    public function fetchMetaTemplates(): array
    {
        $c = $this->credentials();
        if (!$c['isLive'] || empty($c['apiKey']) || empty($c['wabaId'])) {
            return ['ok' => false, 'mode' => 'mock', 'message' => 'WhatsApp live credentials are not configured.', 'templates' => []];
        }
        $response = Http::withToken($c['apiKey'])
            ->timeout(15)
            ->get("{$c['endpoint']}/{$c['wabaId']}/message_templates", [
                'limit' => 100,
                'fields' => 'id,name,category,status,language,components',
            ]);
        if (!$response->successful()) {
            Log::warning('WhatsApp template sync failed', ['status' => $response->status(), 'body' => $response->body()]);
            return ['ok' => false, 'mode' => 'live', 'message' => data_get($response->json(), 'error.message', 'Failed to fetch templates from Meta.'), 'templates' => []];
        }
        return ['ok' => true, 'mode' => 'live', 'templates' => data_get($response->json(), 'data', [])];
    }

    public function createMetaTemplate(array $data): array
    {
        $c = $this->credentials();
        if (!$c['isLive'] || empty($c['apiKey']) || empty($c['wabaId'])) {
            return ['ok' => true, 'mode' => 'mock', 'id' => null, 'status' => 'PENDING'];
        }
        $response = Http::withToken($c['apiKey'])
            ->timeout(15)
            ->post("{$c['endpoint']}/{$c['wabaId']}/message_templates", [
                'name' => $data['name'],
                'category' => strtoupper($data['category'] ?? 'UTILITY'),
                'language' => $data['language'] ?? 'en_US',
                'components' => $this->buildComponents($data),
            ]);
        if (!$response->successful()) {
            Log::warning('WhatsApp create template failed', ['status' => $response->status(), 'body' => $response->body()]);
            $errMsg = data_get($response->json(), 'error.error_user_msg') ?: data_get($response->json(), 'error.message', 'Meta rejected the template.');
            return ['ok' => false, 'mode' => 'live', 'message' => $errMsg];
        }
        return [
            'ok' => true,
            'mode' => 'live',
            'id' => data_get($response->json(), 'id'),
            'status' => strtoupper((string) data_get($response->json(), 'status', 'PENDING')),
        ];
    }

    public function updateMetaTemplate(string $metaTemplateId, array $data): array
    {
        $c = $this->credentials();
        if (!$c['isLive'] || empty($c['apiKey'])) {
            return ['ok' => true, 'mode' => 'mock'];
        }
        $response = Http::withToken($c['apiKey'])
            ->timeout(15)
            ->post("{$c['endpoint']}/{$metaTemplateId}", [
                'category' => strtoupper($data['category'] ?? 'UTILITY'),
                'components' => $this->buildComponents($data),
            ]);
        if (!$response->successful()) {
            Log::warning('WhatsApp update template failed', ['status' => $response->status(), 'body' => $response->body()]);
            $errMsg = data_get($response->json(), 'error.error_user_msg') ?: data_get($response->json(), 'error.message', 'Meta rejected the template update.');
            return ['ok' => false, 'mode' => 'live', 'message' => $errMsg];
        }
        return ['ok' => true, 'mode' => 'live'];
    }

    public function deleteMetaTemplate(string $templateName): array
    {
        $c = $this->credentials();
        if (!$c['isLive'] || empty($c['apiKey']) || empty($c['wabaId'])) {
            return ['ok' => true, 'mode' => 'mock'];
        }
        $response = Http::withToken($c['apiKey'])
            ->timeout(15)
            ->delete("{$c['endpoint']}/{$c['wabaId']}/message_templates", [
                'name' => $templateName,
            ]);
        if (!$response->successful()) {
            Log::warning('WhatsApp delete template failed', ['status' => $response->status(), 'body' => $response->body()]);
            return ['ok' => false, 'mode' => 'live', 'message' => data_get($response->json(), 'error.message', 'Failed to delete template on Meta.')];
        }
        return ['ok' => true, 'mode' => 'live'];
    }

    public function sendTemplateMessage(
        string $toPhone,
        string $templateName,
        string $languageCode = 'en_US',
        array $bodyParams = [],
        ?string $customerId = null,
        ?string $saleId = null
    ): WhatsappMessage {
        $c = $this->credentials();
        $isLive = $c['isLive'] && !empty($c['apiKey']) && !empty($c['phoneNumberId']);
        $providerMsgId = null;
        $status = 'Delivered';
        $mode = 'mock';

        if ($isLive) {
            $this->lastError = null;
            $mode = 'live';
            $normalizedPhone = $this->normalizePhone($toPhone);
            $templatePayload = [
                'name' => $templateName,
                'language' => ['code' => $languageCode],
            ];
            if (!empty($bodyParams)) {
                $templatePayload['components'] = [[
                    'type' => 'body',
                    'parameters' => array_map(fn ($v) => ['type' => 'text', 'text' => (string) $v], array_values($bodyParams)),
                ]];
            }
            try {
                $response = Http::withToken($c['apiKey'])
                    ->timeout(15)
                    ->post("{$c['endpoint']}/{$c['phoneNumberId']}/messages", [
                        'messaging_product' => 'whatsapp',
                        'recipient_type' => 'individual',
                        'to' => $normalizedPhone,
                        'type' => 'template',
                        'template' => $templatePayload,
                    ]);
                if ($response->successful()) {
                    $providerMsgId = data_get($response->json(), 'messages.0.id');
                    $status = 'Sent';
                } else {
                    $this->lastError = data_get($response->json(), 'error.error_user_msg')
                        ?: data_get($response->json(), 'error.message', 'Meta rejected the template message.');
                    Log::warning('WhatsApp template send failed', ['status' => $response->status(), 'body' => $response->body()]);
                    $status = 'Failed';
                }
            } catch (\Throwable $e) {
                $this->lastError = $e->getMessage();
                Log::error('WhatsApp template send exception', ['error' => $e->getMessage()]);
                $status = 'Failed';
            }
        } else {
            $providerMsgId = 'mock_' . Str::random(12);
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
            'body' => "[Template: {$templateName}] " . implode(' | ', $bodyParams),
        ]);
    }

    public function sendEventTemplate(
        string $eventKey,
        string $toPhone,
        ?object $customer = null,
        ?object $sale = null
    ): ?WhatsappMessage {
        if (!$toPhone) {
            return null;
        }
        $tpl = WhatsappTemplate::where('event_key', $eventKey)
            ->where('is_active', true)
            ->where('status', 'APPROVED')
            ->first();
        if (!$tpl) {
            return null;
        }
        $store = StoreSetting::first();
        $params = $this->resolveVariables(is_array($tpl->variable_map) ? $tpl->variable_map : [], $customer, $sale, $store);
        return $this->sendTemplateMessage(
            $toPhone,
            $tpl->name,
            $tpl->language ?: 'en_US',
            $params,
            $customer?->id,
            $sale?->id
        );
    }

    public function sendInteractiveButtons(
        string $toPhone,
        string $bodyText,
        array $buttons,
        ?string $customerId = null,
        ?string $saleId = null
    ): WhatsappMessage {
        $c = $this->credentials();
        $isLive = $c['isLive'] && !empty($c['apiKey']) && !empty($c['phoneNumberId']);
        $cleanPhone = $this->normalizePhone($toPhone);
        $providerMsgId = 'mock_' . Str::random(12);
        $status = 'Delivered';
        $mode = 'mock';

        if ($isLive) {
            $this->lastError = null;
            $mode = 'live';
            try {
                $actionButtons = [];
                foreach (array_slice($buttons, 0, 3) as $btn) {
                    $actionButtons[] = [
                        'type' => 'reply',
                        'reply' => [
                            'id' => (string) ($btn['id'] ?? Str::slug($btn['title'] ?? 'opt', '_')),
                            'title' => Str::limit((string) ($btn['title'] ?? 'Option'), 20, ''),
                        ],
                    ];
                }
                $response = Http::withToken($c['apiKey'])
                    ->timeout(15)
                    ->post("{$c['endpoint']}/{$c['phoneNumberId']}/messages", [
                        'messaging_product' => 'whatsapp',
                        'to' => $cleanPhone,
                        'type' => 'interactive',
                        'interactive' => [
                            'type' => 'button',
                            'body' => ['text' => $bodyText],
                            'action' => ['buttons' => $actionButtons],
                        ],
                    ]);
                if ($response->successful()) {
                    $providerMsgId = (string) ($response->json('messages.0.id') ?? $providerMsgId);
                    $status = 'Sent';
                } else {
                    $this->lastError = data_get($response->json(), 'error.error_user_msg')
                        ?: data_get($response->json(), 'error.message', 'Meta rejected the interactive message.');
                    Log::warning('WhatsApp interactive button send failed', ['status' => $response->status(), 'body' => $response->body()]);
                    $status = 'Failed';
                }
            } catch (\Throwable $e) {
                $this->lastError = $e->getMessage();
                Log::error('WhatsApp interactive button error', ['error' => $e->getMessage()]);
                $status = 'Failed';
            }
        }

        return WhatsappMessage::create([
            'id' => $this->nextMessageId(),
            'customer_id' => $customerId,
            'sale_id' => $saleId,
            'channel' => 'WhatsApp',
            'template_name' => 'interactive_buttons',
            'recipient_phone' => $toPhone,
            'sent_date' => now()->toDateString(),
            'status' => $status,
            'provider_message_id' => $providerMsgId,
            'mode' => $mode,
            'body' => $bodyText,
        ]);
    }

    public function sendInteractiveList(
        string $toPhone,
        string $bodyText,
        string $buttonLabel,
        string $sectionTitle,
        array $rows,
        ?string $customerId = null,
        ?string $saleId = null
    ): WhatsappMessage {
        $c = $this->credentials();
        $isLive = $c['isLive'] && !empty($c['apiKey']) && !empty($c['phoneNumberId']);
        $cleanPhone = $this->normalizePhone($toPhone);
        $providerMsgId = 'mock_' . Str::random(12);
        $status = 'Delivered';
        $mode = 'mock';

        if ($isLive) {
            $this->lastError = null;
            $mode = 'live';
            try {
                $formattedRows = [];
                foreach (array_slice($rows, 0, 10) as $row) {
                    $item = [
                        'id' => (string) ($row['id'] ?? Str::slug($row['title'] ?? 'row', '_')),
                        'title' => Str::limit((string) ($row['title'] ?? 'Option'), 24, ''),
                    ];
                    if (!empty($row['description'])) {
                        $item['description'] = Str::limit((string) $row['description'], 72, '');
                    }
                    $formattedRows[] = $item;
                }
                $response = Http::withToken($c['apiKey'])
                    ->timeout(15)
                    ->post("{$c['endpoint']}/{$c['phoneNumberId']}/messages", [
                        'messaging_product' => 'whatsapp',
                        'to' => $cleanPhone,
                        'type' => 'interactive',
                        'interactive' => [
                            'type' => 'list',
                            'body' => ['text' => $bodyText],
                            'action' => [
                                'button' => Str::limit($buttonLabel, 20, ''),
                                'sections' => [
                                    [
                                        'title' => Str::limit($sectionTitle, 24, ''),
                                        'rows' => $formattedRows,
                                    ],
                                ],
                            ],
                        ],
                    ]);
                if ($response->successful()) {
                    $providerMsgId = (string) ($response->json('messages.0.id') ?? $providerMsgId);
                    $status = 'Sent';
                } else {
                    $this->lastError = data_get($response->json(), 'error.error_user_msg')
                        ?: data_get($response->json(), 'error.message', 'Meta rejected the interactive list.');
                    Log::warning('WhatsApp interactive list send failed', ['status' => $response->status(), 'body' => $response->body()]);
                    $status = 'Failed';
                }
            } catch (\Throwable $e) {
                $this->lastError = $e->getMessage();
                Log::error('WhatsApp interactive list error', ['error' => $e->getMessage()]);
                $status = 'Failed';
            }
        }

        return WhatsappMessage::create([
            'id' => $this->nextMessageId(),
            'customer_id' => $customerId,
            'sale_id' => $saleId,
            'channel' => 'WhatsApp',
            'template_name' => 'interactive_list',
            'recipient_phone' => $toPhone,
            'sent_date' => now()->toDateString(),
            'status' => $status,
            'provider_message_id' => $providerMsgId,
            'mode' => $mode,
            'body' => $bodyText,
        ]);
    }
}
