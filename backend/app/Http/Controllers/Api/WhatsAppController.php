<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityFeed;
use App\Models\Automation;
use App\Models\Customer;
use App\Models\Sale;
use App\Models\ServiceReview;
use App\Models\WhatsappCampaign;
use App\Models\WhatsappMessage;
use App\Models\WhatsappTemplate;
use App\Services\WhatsAppService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class WhatsAppController extends Controller
{
    public function settings(WhatsAppService $wa): JsonResponse
    {
        return response()->json($wa->getSettings()->toFrontendArray());
    }

    public function updateSettings(Request $request, WhatsAppService $wa): JsonResponse
    {
        $settings = $wa->getSettings();
        $data = $request->validate([
            'connected' => ['nullable', 'boolean'],
            'mode' => ['nullable', 'in:mock,live'],
            'endpoint' => ['nullable', 'url', 'max:255'],
            'apiKey' => ['nullable', 'string'],
            'wabaId' => ['nullable', 'string', 'max:80'],
            'phoneNumberId' => ['nullable', 'string', 'max:80'],
            'phone' => ['nullable', 'string', 'max:40'],
            'displayName' => ['nullable', 'string', 'max:255'],
            'category' => ['nullable', 'string', 'max:255'],
            'locality' => ['nullable', 'string', 'max:255'],
        ]);

        $updates = [
            'connected' => array_key_exists('connected', $data) ? (bool) $data['connected'] : $settings->connected,
            'mode' => $data['mode'] ?? $settings->mode,
            'endpoint' => $data['endpoint'] ?? $settings->endpoint,
            'waba_id' => array_key_exists('wabaId', $data) ? ($data['wabaId'] ?? '') : $settings->waba_id,
            'phone_number_id' => array_key_exists('phoneNumberId', $data) ? ($data['phoneNumberId'] ?? '') : $settings->phone_number_id,
            'phone' => array_key_exists('phone', $data) ? ($data['phone'] ?? '') : $settings->phone,
            'display_name' => array_key_exists('displayName', $data) ? ($data['displayName'] ?? '') : $settings->display_name,
            'category' => array_key_exists('category', $data) ? ($data['category'] ?? '') : $settings->category,
            'locality' => array_key_exists('locality', $data) ? ($data['locality'] ?? '') : $settings->locality,
            'last_sync_at' => now(),
        ];

        if (!empty($data['apiKey']) && !str_contains($data['apiKey'], '•')) {
            $updates['api_key'] = $data['apiKey'];
        }

        $settings->update($updates);
        return response()->json($settings->fresh()->toFrontendArray());
    }

    public function automations(): JsonResponse
    {
        return response()->json(Automation::orderBy('id')->get()->map->toFrontendArray()->values());
    }

    public function updateAutomation(Request $request, string $id): JsonResponse
    {
        $auto = Automation::findOrFail($id);
        $data = $request->validate([
            'name' => ['sometimes', 'string', 'max:255'],
            'trig' => ['sometimes', 'string', 'max:255'],
            'lead' => ['sometimes', 'integer', 'min:0', 'max:365'],
            'on' => ['sometimes', 'boolean'],
            'body' => ['sometimes', 'string'],
            'tplName' => ['nullable', 'string', 'max:120'],
            'tplLang' => ['nullable', 'string', 'max:20'],
            'variableMap' => ['nullable', 'array'],
        ]);

        $auto->update([
            'name' => $data['name'] ?? $auto->name,
            'trigger_event' => $data['trig'] ?? $auto->trigger_event,
            'lead_days' => array_key_exists('lead', $data) ? (int) $data['lead'] : $auto->lead_days,
            'enabled' => array_key_exists('on', $data) ? (bool) $data['on'] : $auto->enabled,
            'body' => $data['body'] ?? $auto->body,
            'template_name' => array_key_exists('tplName', $data) ? ($data['tplName'] ?: null) : $auto->template_name,
            'template_lang' => array_key_exists('tplLang', $data) ? ($data['tplLang'] ?: 'en_US') : $auto->template_lang,
            'variable_map' => array_key_exists('variableMap', $data) ? ($data['variableMap'] ?? []) : $auto->variable_map,
        ]);

        return response()->json($auto->toFrontendArray());
    }

    public function deleteAutomation(Request $request, string $id): JsonResponse
    {
        $auto = Automation::findOrFail($id);
        $name = $auto->name;
        $auto->delete();

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "WhatsApp trigger deleted: {$name}",
            'time_label' => 'Just now',
            'category' => 'whatsapp',
            'target_path' => 'automations',
            'user_id' => $request->user()?->id,
        ]);

        return response()->json(['deleted' => true, 'id' => $id]);
    }

    public function templates(): JsonResponse
    {
        return response()->json(WhatsappTemplate::orderByDesc('updated_at')->orderBy('name')->get()->map->toFrontendArray()->values());
    }

    public function syncTemplates(Request $request, WhatsAppService $wa): JsonResponse
    {
        $res = $wa->fetchMetaTemplates();
        if (!$res['ok']) {
            return response()->json(['message' => $res['message']], 422);
        }

        foreach ($res['templates'] as $mt) {
            $components = $mt['components'] ?? [];
            $header = '';
            $body = '';
            $footer = '';
            $buttons = [];
            foreach ($components as $comp) {
                $type = strtoupper($comp['type'] ?? '');
                if ($type === 'HEADER' && isset($comp['text'])) {
                    $header = (string) $comp['text'];
                } elseif ($type === 'BODY' && isset($comp['text'])) {
                    $body = (string) $comp['text'];
                } elseif ($type === 'FOOTER' && isset($comp['text'])) {
                    $footer = (string) $comp['text'];
                } elseif ($type === 'BUTTONS' && is_array($comp['buttons'] ?? null)) {
                    $buttons = $comp['buttons'];
                }
            }
            $id = (string) ($mt['id'] ?? ('tpl_' . Str::slug($mt['name'] ?? 'template', '_')));
            WhatsappTemplate::updateOrCreate(
                ['id' => $id],
                [
                    'name' => $mt['name'] ?? $id,
                    'category' => strtoupper($mt['category'] ?? 'UTILITY'),
                    'status' => strtoupper($mt['status'] ?? 'PENDING'),
                    'language' => $mt['language'] ?? 'en_US',
                    'header' => $header,
                    'body' => $body ?: '-',
                    'footer' => $footer,
                    'buttons' => $buttons,
                ]
            );
        }

        $wa->fetchMetaPhoneProfile();

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => 'WhatsApp templates synced from Meta (' . count($res['templates']) . ')',
            'time_label' => 'Just now',
            'category' => 'whatsapp',
            'target_path' => 'automations',
            'user_id' => $request->user()?->id,
        ]);

        return response()->json([
            'templates' => WhatsappTemplate::orderByDesc('updated_at')->orderBy('name')->get()->map->toFrontendArray()->values(),
            'settings' => $wa->getSettings()->toFrontendArray(),
        ]);
    }

    public function storeTemplate(Request $request, WhatsAppService $wa): JsonResponse
    {
        $data = $request->validate([
            'id' => ['nullable', 'string', 'max:60'],
            'name' => ['required', 'string', 'max:120'],
            'cat' => ['nullable', 'string', 'max:30'],
            'status' => ['nullable', 'string', 'max:30'],
            'lang' => ['nullable', 'string', 'max:20'],
            'header' => ['nullable', 'string', 'max:255'],
            'body' => ['required', 'string'],
            'footer' => ['nullable', 'string', 'max:255'],
            'buttons' => ['nullable', 'array'],
            'variableMap' => ['nullable', 'array'],
            'eventKey' => ['nullable', 'string', 'in:customer_created,sale_created,srv1_due,srv2_due'],
            'isActive' => ['nullable', 'boolean'],
            'leadDays' => ['nullable', 'integer', 'min:0', 'max:90'],
        ]);

        $eventKey = !empty($data['eventKey']) ? $data['eventKey'] : null;
        $slugName = Str::slug($data['name'], '_');
        $payload = [
            'name' => $slugName,
            'category' => strtoupper($data['cat'] ?? 'UTILITY'),
            'language' => $data['lang'] ?? 'en_US',
            'header' => $data['header'] ?? '',
            'body' => $data['body'],
            'footer' => $data['footer'] ?? '',
            'buttons' => $data['buttons'] ?? [],
            'variableMap' => $data['variableMap'] ?? [],
        ];

        $metaRes = $wa->createMetaTemplate($payload);
        if (!$metaRes['ok']) {
            return response()->json(['message' => $metaRes['message']], 422);
        }

        $finalStatus = strtoupper($metaRes['status'] ?? ($data['status'] ?? 'PENDING'));
        $isActive = $eventKey && !empty($data['isActive']) && $finalStatus === 'APPROVED';
        if ($isActive) {
            WhatsappTemplate::where('event_key', $eventKey)->update(['is_active' => false]);
        }

        $id = $metaRes['id'] ?: ($data['id'] ?? ('tpl_' . $slugName . '_' . Str::lower(Str::random(3))));
        $tpl = WhatsappTemplate::create([
            'id' => (string) $id,
            'name' => $slugName,
            'category' => $payload['category'],
            'status' => $finalStatus,
            'language' => $payload['language'],
            'header' => $payload['header'],
            'body' => $payload['body'],
            'footer' => $payload['footer'],
            'buttons' => $payload['buttons'],
            'variable_map' => $payload['variableMap'],
            'event_key' => $eventKey,
            'is_active' => $isActive,
            'lead_days' => in_array($eventKey, ['srv1_due', 'srv2_due'], true) ? ($data['leadDays'] ?? 14) : null,
        ]);

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "WhatsApp template created: {$tpl->name}",
            'time_label' => 'Just now',
            'category' => 'whatsapp',
            'target_path' => 'automations',
            'user_id' => $request->user()?->id,
        ]);

        return response()->json($tpl->toFrontendArray(), 201);
    }

    public function updateTemplate(Request $request, string $id, WhatsAppService $wa): JsonResponse
    {
        $tpl = WhatsappTemplate::findOrFail($id);
        $data = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:120'],
            'cat' => ['nullable', 'string', 'max:30'],
            'lang' => ['nullable', 'string', 'max:20'],
            'header' => ['nullable', 'string', 'max:255'],
            'body' => ['sometimes', 'required', 'string'],
            'footer' => ['nullable', 'string', 'max:255'],
            'buttons' => ['nullable', 'array'],
            'variableMap' => ['nullable', 'array'],
            'eventKey' => ['nullable', 'string', 'in:customer_created,sale_created,srv1_due,srv2_due'],
            'isActive' => ['nullable', 'boolean'],
            'leadDays' => ['nullable', 'integer', 'min:0', 'max:90'],
        ]);

        $contentChanged = array_key_exists('header', $data)
            || array_key_exists('body', $data)
            || array_key_exists('footer', $data)
            || array_key_exists('buttons', $data);

        $eventKey = array_key_exists('eventKey', $data)
            ? (!empty($data['eventKey']) ? $data['eventKey'] : null)
            : $tpl->event_key;

        $wantActive = array_key_exists('isActive', $data) ? (bool) $data['isActive'] : (bool) $tpl->is_active;
        if ($wantActive && $eventKey && strtoupper($tpl->status) !== 'APPROVED') {
            return response()->json(['message' => 'Only APPROVED templates can be activated for an event.'], 422);
        }
        if ($contentChanged && $wa->isLiveConfigured()) {
            $wantActive = false;
        }

        $payload = [
            'name' => isset($data['name']) ? Str::slug($data['name'], '_') : $tpl->name,
            'category' => isset($data['cat']) ? strtoupper($data['cat']) : $tpl->category,
            'language' => $data['lang'] ?? $tpl->language,
            'header' => array_key_exists('header', $data) ? ($data['header'] ?? '') : ($tpl->header ?? ''),
            'body' => $data['body'] ?? $tpl->body,
            'footer' => array_key_exists('footer', $data) ? ($data['footer'] ?? '') : ($tpl->footer ?? ''),
            'buttons' => array_key_exists('buttons', $data) ? ($data['buttons'] ?? []) : ($tpl->buttons ?? []),
        ];

        if ($contentChanged) {
            $metaRes = $wa->updateMetaTemplate($tpl->id, $payload);
            if (!$metaRes['ok']) {
                return response()->json(['message' => $metaRes['message']], 422);
            }
        }

        if ($wantActive && $eventKey) {
            WhatsappTemplate::where('event_key', $eventKey)->where('id', '!=', $tpl->id)->update(['is_active' => false]);
        }

        $tpl->update([
            'name' => $payload['name'],
            'category' => $payload['category'],
            'language' => $payload['language'],
            'header' => $payload['header'],
            'body' => $payload['body'],
            'footer' => $payload['footer'],
            'buttons' => $payload['buttons'],
            'variable_map' => array_key_exists('variableMap', $data) ? ($data['variableMap'] ?? []) : $tpl->variable_map,
            'event_key' => $eventKey,
            'is_active' => $eventKey ? $wantActive : false,
            'lead_days' => in_array($eventKey, ['srv1_due', 'srv2_due'], true)
                ? (array_key_exists('leadDays', $data) ? $data['leadDays'] : ($tpl->lead_days ?? 14))
                : null,
            'status' => ($contentChanged && $wa->isLiveConfigured()) ? 'PENDING' : $tpl->status,
        ]);

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "WhatsApp template updated: {$tpl->name}",
            'time_label' => 'Just now',
            'category' => 'whatsapp',
            'target_path' => 'automations',
            'user_id' => $request->user()?->id,
        ]);

        return response()->json($tpl->fresh()->toFrontendArray());
    }

    public function deleteTemplate(Request $request, string $id, WhatsAppService $wa): JsonResponse
    {
        $tpl = WhatsappTemplate::findOrFail($id);
        $metaRes = $wa->deleteMetaTemplate($tpl->name);
        if (!$metaRes['ok']) {
            return response()->json(['message' => $metaRes['message']], 422);
        }
        $name = $tpl->name;
        $tpl->delete();

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "WhatsApp template deleted: {$name}",
            'time_label' => 'Just now',
            'category' => 'whatsapp',
            'target_path' => 'automations',
            'user_id' => $request->user()?->id,
        ]);

        return response()->json(['deleted' => true, 'id' => $id]);
    }

    public function campaigns(): JsonResponse
    {
        return response()->json(WhatsappCampaign::orderByDesc('created_at')->get()->map->toFrontendArray()->values());
    }

    public function storeCampaign(Request $request, WhatsAppService $wa): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'tplId' => ['nullable', 'string', 'max:60'],
            'tplName' => ['nullable', 'string', 'max:120'],
            'audience' => ['nullable', 'string', 'max:255'],
            'body' => ['nullable', 'string'],
            'customerIds' => ['nullable', 'array'],
        ]);

        $tpl = !empty($data['tplId']) ? WhatsappTemplate::find($data['tplId']) : null;
        $targets = !empty($data['customerIds'])
            ? Customer::whereIn('id', $data['customerIds'])->get()
            : Customer::where('active', true)->get();

        $sent = 0;
        $delivered = 0;
        $bodyTemplate = $data['body'] ?? $tpl?->body ?? "Hello {{customer_name}}, greeting from Mobile Point AC Care!";

        foreach ($targets as $customer) {
            $text = str_replace(
                ['{{customer_name}}', '{{name}}'],
                [$customer->name, $customer->name],
                $bodyTemplate
            );
            $msg = $wa->sendTextMessage($customer->phone, $text, $customer->id, null, $tpl?->name ?? $data['tplName'] ?? $data['name']);
            $sent++;
            if (in_array($msg->status, ['Delivered', 'Sent'], true)) {
                $delivered++;
            }
        }

        $campId = 'CAMP-' . (WhatsappCampaign::count() + 101);
        while (WhatsappCampaign::where('id', $campId)->exists()) {
            $campId = 'CAMP-' . random_int(200, 9999);
        }

        $campaign = WhatsappCampaign::create([
            'id' => $campId,
            'name' => $data['name'],
            'template_id' => $tpl?->id,
            'template_name' => $tpl?->name ?? ($data['tplName'] ?? ''),
            'audience' => $data['audience'] ?? 'All Active Customers',
            'sent_count' => $sent,
            'delivered_count' => $delivered,
            'read_count' => 0,
            'reply_count' => 0,
            'status' => 'Completed',
            'created_label' => now()->format('Y-m-d h:i A'),
        ]);

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => "Broadcast campaign launched: {$campaign->name} ({$sent} sent)",
            'time_label' => 'Just now',
            'category' => 'messages',
            'target_path' => 'automations',
            'user_id' => $request->user()?->id,
        ]);

        return response()->json($campaign->toFrontendArray(), 201);
    }

    public function messages(): JsonResponse
    {
        return response()->json(WhatsappMessage::orderByDesc('created_at')->limit(200)->get()->map->toFrontendArray()->values());
    }

    public function sendMessage(Request $request, WhatsAppService $wa): JsonResponse
    {
        $data = $request->validate([
            'cid' => ['nullable', 'string', 'max:32'],
            'saleId' => ['nullable', 'string', 'max:40'],
            'phone' => ['nullable', 'string', 'max:40'],
            'tpl' => ['nullable', 'string', 'max:255'],
            'tplId' => ['nullable', 'string', 'max:60'],
            'text' => ['nullable', 'string'],
        ]);

        $phone = trim((string) ($data['phone'] ?? ''));
        if (!$phone && !empty($data['cid'])) {
            $phone = Customer::find($data['cid'])?->phone ?? '';
        }
        if (!$phone) {
            return response()->json(['message' => 'Recipient phone number is required.'], 422);
        }

        if (!empty($data['tplId'])) {
            $tpl = WhatsappTemplate::find($data['tplId']);
            if (!$tpl) {
                return response()->json(['message' => 'Template not found.'], 404);
            }
            $samples = WhatsAppService::sampleValuesMap();
            $params = [];
            foreach ($tpl->variable_map ?? [] as $key) {
                $params[] = (string) ($samples[$key] ?? 'Sample');
            }
            $msg = $wa->sendTemplateMessage($phone, $tpl->name, $tpl->language ?: 'en_US', $params, $data['cid'] ?? null, $data['saleId'] ?? null, $tpl->body);
            $logTitle = 'WhatsApp template test sent: ' . $tpl->name;
        } else {
            $text = (string) ($data['text'] ?? '');
            if ($text === '') {
                return response()->json(['message' => 'Message text is required.'], 422);
            }
            $msg = $wa->sendTextMessage($phone, $text, $data['cid'] ?? null, $data['saleId'] ?? null, $data['tpl'] ?? null);
            $logTitle = 'WhatsApp sent: ' . Str::limit($text, 60);
        }

        ActivityFeed::create([
            'id' => 'EV-' . Str::upper(Str::random(6)),
            'title' => $logTitle,
            'time_label' => 'Just now',
            'category' => 'messages',
            'target_path' => 'automations',
            'user_id' => $request->user()?->id,
        ]);

        if ($msg->status === 'Failed') {
            return response()->json([
                'message' => $wa->lastError() ?: 'Meta failed to send the message.',
                'whatsappMessage' => $msg->toFrontendArray(),
            ], 422);
        }

        return response()->json($msg->toFrontendArray(), 201);
    }

    public function verifyWebhook(Request $request): Response
    {
        $mode = $request->query('hub_mode');
        $token = $request->query('hub_verify_token');
        $challenge = $request->query('hub_challenge');

        if ($mode === 'subscribe' && $token === config('services.whatsapp.webhook_verify_token')) {
            return response((string) $challenge, 200);
        }

        return response('Forbidden', 403);
    }

    public function receiveWebhook(Request $request, WhatsAppService $wa): JsonResponse
    {
        Log::info('WhatsApp webhook event received', $request->all());

        $statuses = data_get($request->all(), 'entry.0.changes.0.value.statuses', []);
        foreach ($statuses as $st) {
            $msgId = $st['id'] ?? null;
            $state = ucfirst(strtolower($st['status'] ?? ''));
            if ($state === 'Failed') {
                Log::warning('WhatsApp delivery status failed', [
                    'message_id' => $msgId,
                    'recipient' => $st['recipient_id'] ?? null,
                    'errors' => $st['errors'] ?? [],
                ]);
            }
            if ($msgId && $state) {
                WhatsappMessage::where('provider_message_id', $msgId)->update(['status' => $state]);
            }
        }

        $messages = data_get($request->all(), 'entry.0.changes.0.value.messages', []);
        foreach ($messages as $incoming) {
            $fromDigits = preg_replace('/[^0-9]/', '', (string) ($incoming['from'] ?? ''));
            if ($fromDigits === '') {
                continue;
            }

            $msgType = (string) ($incoming['type'] ?? 'text');
            $replyId = '';
            $text = '';
            $flowData = null;

            if ($msgType === 'interactive') {
                $iType = (string) data_get($incoming, 'interactive.type', '');
                if ($iType === 'button_reply') {
                    $replyId = (string) data_get($incoming, 'interactive.button_reply.id', '');
                    $text = trim((string) data_get($incoming, 'interactive.button_reply.title', ''));
                } elseif ($iType === 'list_reply') {
                    $replyId = (string) data_get($incoming, 'interactive.list_reply.id', '');
                    $text = trim((string) data_get($incoming, 'interactive.list_reply.title', ''));
                } elseif ($iType === 'nfm_reply') {
                    $rawJson = (string) data_get($incoming, 'interactive.nfm_reply.response_json', '');
                    $decoded = json_decode($rawJson, true);
                    if (is_array($decoded)) {
                        $flowData = $decoded;
                    }
                    $text = 'WhatsApp Flow submission';
                }
            } elseif ($msgType === 'button') {
                $replyId = (string) data_get($incoming, 'button.payload', '');
                $text = trim((string) data_get($incoming, 'button.text', ''));
            } else {
                $text = trim((string) data_get($incoming, 'text.body', ''));
            }

            if ($text === '' && !$flowData) {
                continue;
            }

            $tail = substr($fromDigits, -10);
            $sale = Sale::whereRaw("REPLACE(REPLACE(REPLACE(cust_phone, ' ', ''), '+', ''), '-', '') LIKE ?", ["%{$tail}"])
                ->orderByDesc('created_at')
                ->first();

            if (!$sale) {
                continue;
            }

            $serviceNum = $sale->srv2_feedback_sent_at ? 2 : 1;
            $serviceDone = null;
            $rating = null;
            $comment = $text;

            if (is_array($flowData)) {
                if (isset($flowData['service_done'])) {
                    $serviceDone = in_array(strtolower((string) $flowData['service_done']), ['yes', 'true', '1', 'done'], true);
                }
                if (isset($flowData['rating']) && is_numeric($flowData['rating'])) {
                    $rating = max(1, min(5, (int) $flowData['rating']));
                }
                $issues = [];
                if (isset($flowData['issues']) && is_array($flowData['issues'])) {
                    $issues = array_filter(array_map('strval', $flowData['issues']));
                }
                $parts = [];
                if (!empty($issues)) {
                    $parts[] = 'Issues: ' . implode(', ', $issues);
                }
                if (!empty($flowData['comment'])) {
                    $parts[] = trim((string) $flowData['comment']);
                }
                $comment = $parts ? implode(' | ', $parts) : 'WhatsApp Flow feedback';
            } elseif (str_starts_with($replyId, 'fb_yes')) {
                $serviceDone = true;
                $parts = explode(':', $replyId);
                if (isset($parts[2]) && in_array((int) $parts[2], [1, 2], true)) {
                    $serviceNum = (int) $parts[2];
                }
            } elseif (str_starts_with($replyId, 'fb_no')) {
                $serviceDone = false;
                $parts = explode(':', $replyId);
                if (isset($parts[2]) && in_array((int) $parts[2], [1, 2], true)) {
                    $serviceNum = (int) $parts[2];
                }
            } elseif (str_starts_with($replyId, 'rate:')) {
                $parts = explode(':', $replyId);
                if (isset($parts[2]) && in_array((int) $parts[2], [1, 2], true)) {
                    $serviceNum = (int) $parts[2];
                }
                if (isset($parts[3]) && is_numeric($parts[3])) {
                    $rating = max(1, min(5, (int) $parts[3]));
                }
            } else {
                $upper = strtoupper($text);
                if (preg_match('/\b(YES|DONE|COMPLETED|OK)\b/', $upper)) {
                    $serviceDone = true;
                } elseif (preg_match('/\b(NO|NOT YET|PENDING)\b/', $upper)) {
                    $serviceDone = false;
                }
                if (preg_match('/\b([1-5])\b/', $upper, $m)) {
                    $rating = (int) $m[1];
                }
            }

            if ($serviceDone !== null || $rating !== null || $flowData) {
                $existing = ServiceReview::where('sale_id', $sale->id)->where('service_number', $serviceNum)->first();
                $review = ServiceReview::updateOrCreate(
                    ['sale_id' => $sale->id, 'service_number' => $serviceNum],
                    [
                        'customer_id' => $sale->customer_id,
                        'service_done' => $serviceDone !== null ? $serviceDone : ($existing?->service_done),
                        'rating' => $rating !== null ? $rating : ($existing?->rating),
                        'comment' => $comment,
                        'channel' => $flowData ? 'WhatsApp Flow' : 'WhatsApp',
                        'replied_at' => now(),
                    ]
                );

                $prefix = $serviceNum === 1 ? 'srv1' : 'srv2';
                if ($serviceDone !== null) {
                    $sale->update([
                        "{$prefix}_confirmed" => $serviceDone,
                        "{$prefix}_status" => $serviceDone ? 'Completed' : 'Pending Confirmation',
                        "{$prefix}_done_date" => $serviceDone ? now()->toDateString() : null,
                    ]);
                }

                if ($serviceDone === true && $rating === null && !$flowData) {
                    $wa->sendInteractiveList(
                        $sale->cust_phone,
                        "Thank you for confirming! How would you rate your AC service experience?",
                        'Rate service',
                        'Service rating',
                        [
                            ['id' => "rate:{$sale->id}:{$serviceNum}:5", 'title' => '5 Stars - Excellent'],
                            ['id' => "rate:{$sale->id}:{$serviceNum}:4", 'title' => '4 Stars - Good'],
                            ['id' => "rate:{$sale->id}:{$serviceNum}:3", 'title' => '3 Stars - Average'],
                            ['id' => "rate:{$sale->id}:{$serviceNum}:2", 'title' => '2 Stars - Needs work'],
                            ['id' => "rate:{$sale->id}:{$serviceNum}:1", 'title' => '1 Star - Poor'],
                        ],
                        $sale->customer_id,
                        $sale->id
                    );
                } elseif ($rating !== null && !$flowData) {
                    $wa->sendTextMessage(
                        $sale->cust_phone,
                        "Thank you for rating us {$rating}/5! We appreciate your feedback.",
                        $sale->customer_id,
                        $sale->id,
                        'feedback_thanks'
                    );
                }

                ActivityFeed::create([
                    'id' => 'EV-' . Str::upper(Str::random(6)),
                    'title' => "WhatsApp review from {$sale->cust_name}: " . ($serviceDone === true ? 'Service Done' : ($serviceDone === false ? 'Not Yet' : 'Reply')) . ($review->rating ? " · {$review->rating}/5★" : ''),
                    'time_label' => 'Just now',
                    'category' => 'messages',
                    'target_path' => "sales/{$sale->id}",
                ]);
            }
        }

        $field = data_get($request->all(), 'entry.0.changes.0.field');
        $tplEvent = data_get($request->all(), 'entry.0.changes.0.value');
        if ($field === 'message_template_status_update' && is_array($tplEvent)) {
            $metaId = (string) ($tplEvent['message_template_id'] ?? '');
            $metaName = (string) ($tplEvent['message_template_name'] ?? '');
            $newStatus = strtoupper((string) ($tplEvent['event'] ?? ''));
            if ($newStatus) {
                $tpl = null;
                if ($metaId) {
                    $tpl = WhatsappTemplate::find($metaId);
                }
                if (!$tpl && $metaName) {
                    $tpl = WhatsappTemplate::where('name', $metaName)->first();
                }
                if ($tpl) {
                    $tpl->update(['status' => $newStatus]);
                }
            }
        }

        return response()->json(['received' => true]);
    }
}
